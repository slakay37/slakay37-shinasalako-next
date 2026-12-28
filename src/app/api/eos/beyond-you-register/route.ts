import { Resend } from "resend";
import { NextResponse } from "next/server";
import { getProduct } from "@/lib/registry";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { BEYOND_YOU_PRODUCT_ID, BEYOND_YOU_TEAM_PRODUCT_ID, CREDIT_AMOUNTS, type CreditType } from "@/lib/beyond-you-credit";
import { signSiteDownload } from "@/lib/site-download";
import { generateDownloadUrl } from "@/lib/r2";
import { PRODUCT_FILE_MAP } from "@/lib/products";
import { NEXT_COHORT } from "@/lib/data/beyond-you";
import { JOINING, joiningEmailHtml, joiningSubject } from "@/lib/data/beyond-you-joining";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";

/**
 * POST /api/eos/beyond-you-register  { reference }
 *
 * Called after the Paystack popup reports success for a Beyond You place.
 * The payment is checked with Paystack's verify API before the confirmation
 * and the alert are sent. The amount must be the full fee, or the fee less the
 * CLARITY credit when the server marked the transaction clarityCredit "yes".
 */
export async function POST(req: Request) {
  const { allowed } = rateLimit(getIP(req), "payment");
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  try {
    const { reference } = await req.json();
    if (!reference || !/^[A-Za-z0-9_-]{6,100}$/.test(String(reference))) {
      return NextResponse.json({ error: "Invalid reference" }, { status: 400 });
    }

    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } }
    );
    if (!verifyRes.ok) {
      console.error("Beyond You verify failed:", verifyRes.status);
      return NextResponse.json({ error: "Could not verify payment" }, { status: 502 });
    }
    const { data } = await verifyRes.json();

    const m = data?.metadata || {};
    const isTeam = m.productId === BEYOND_YOU_TEAM_PRODUCT_ID;
    const full = getProduct(isTeam ? BEYOND_YOU_TEAM_PRODUCT_ID : BEYOND_YOU_PRODUCT_ID)!.amountNaira;
    const creditType: CreditType | null = isTeam
      ? null
      : m.creditType === "reset" || m.creditType === "clarity"
        ? m.creditType
        : m.clarityCredit === "yes"
          ? "clarity"
          : null;
    // The credit was worked out at checkout and stored in the metadata; older payments fall back to the fixed amounts.
    const storedCredit = Number(m.creditNaira);
    const creditNaira = !creditType
      ? 0
      : Number.isFinite(storedCredit) && storedCredit > 0 && storedCredit <= CREDIT_AMOUNTS[creditType]
        ? storedCredit
        : CREDIT_AMOUNTS[creditType];
    const expected = full - creditNaira;
    const paid =
      data?.status === "success" &&
      data?.currency === "NGN" &&
      Number(data?.amount) === expected * 100 &&
      (m.productId === BEYOND_YOU_PRODUCT_ID || isTeam);
    if (!paid) {
      return NextResponse.json({ error: "Payment not confirmed" }, { status: 402 });
    }

    const email: string = data.customer?.email;
    const clean = (v: unknown, max = 300) => escapeHtml(String(v ?? "").slice(0, max));
    const name = clean(m.name || "there", 100);
    const firstName = escapeHtml(String(m.name || "there").trim().split(/\s+/)[0] || "there");
    const ref = escapeHtml(String(data.reference));
    const amount = `&#8358;${expected.toLocaleString("en-NG")}`;
    const creditLabel = creditType === "reset" ? "Reset 3.0 ticket credit" : creditType === "clarity" ? "CLARITY call credit" : "";

    // Bonus: the book, digital edition (link valid for 48 hours).
    let ebookUrl = "";
    try {
      const key = PRODUCT_FILE_MAP["EOS Book eBook"];
      if (key) ebookUrl = key.startsWith("site:") ? signSiteDownload(key.slice(5)) : await generateDownloadUrl(key);
    } catch (err) {
      console.error("Beyond You eBook link failed:", err);
    }

    await addToEmailList(email, String(m.name || ""));

    await Promise.allSettled([
      resend.emails.send({
        from: `Shina Salako <${FROM}>`,
        to: [email],
        replyTo: REPLY_TO,
        subject: "Your place on Beyond You is confirmed",
        html: `
          <p>Hi ${firstName},</p>
          <p>Thank you. Your payment of ${amount}${creditLabel ? ` (with your ${creditLabel})` : ""} is confirmed, and your place on <strong>Beyond You</strong> is reserved.${isTeam ? ` You're joining as part of the team of the founder who booked with ${clean(m.founderEmail, 120)}, so the two of you can build the systems together.` : ""}</p>
          <p><strong>${NEXT_COHORT.dates}</strong><br>${NEXT_COHORT.format}. We'll email you the joining link and the timetable before the first day.</p>
          <p><strong>Before then:</strong> take the 12-minute <a href="https://shinasalako.com/entrepreneur-os/diagnostic">Founder Diagnostic</a> if you haven't yet. We'll use your score on the first evening, and again on the last to see what changed.</p>
          <p><strong>Your bonuses:</strong></p>
          <ul>
            <li><strong>The book, digital edition.</strong> ${ebookUrl ? `<a href="${ebookUrl}">Download <em>The Entrepreneur Operating System</em></a> (this link works for 48 hours, so save the file).` : "We'll email you the eBook separately within a day."}</li>
            <li><strong>Your diagnostic, read by me.</strong> Take the Founder Diagnostic before the first evening, and I'll send you a short written note on your result.</li>
            <li><strong>The Founder Toolkit.</strong> All six worksheets and the SOP template, sent with your joining details.</li>
            <li><strong>Replays for 14 days</strong>, in case an evening gets taken from you.</li>
            <li><strong>The 30-day check-in</strong>, a live session a month after the last evening.</li>
          </ul>
          <p><strong>My first-evening promise:</strong> join on Thursday 11 March and do the work. If by 9pm you feel Beyond You isn't for you, email me before midnight and I'll refund your full fee.</p>
          <p>Block 7pm to 9pm (Lagos time) on all three evenings in your diary, and tell your team you'll be working on the business, not in it. If you have questions before then, just reply to this email.</p>
          <p>Please keep this email. Your payment reference is ${ref}.</p>
          <p>I'm looking forward to working with you,<br>Shina</p>
        `,
      }),
      resend.emails.send({
        from: `Shina Salako Website <${FROM}>`,
        to: [process.env.RESEND_TO_EMAIL || "hello@shinasalako.com"],
        replyTo: email,
        subject: `New Beyond You ${isTeam ? "team place" : "place"}: ${name} (paid ${expected.toLocaleString("en-NG")})`,
        html: `
          <p><strong>Paid Beyond You ${isTeam ? "team place" : "place"}, ${escapeHtml(String(NEXT_COHORT.dates))}.</strong>${isTeam ? `<br><strong>Joining founder:</strong> ${clean(m.founderEmail, 120)}<br><strong>Role:</strong> ${clean(m.role, 60) || "not given"}` : ""}</p>
          <p><strong>Name:</strong> ${name}<br>
             <strong>Email:</strong> ${escapeHtml(email)}<br>
             <strong>WhatsApp:</strong> ${clean(m.phone, 40)}<br>
             <strong>Business:</strong> ${clean(m.business, 200) || "not given"}<br>
             <strong>Team size:</strong> ${clean(m.team, 40) || "not given"}<br>
             <strong>Weakest system:</strong> ${clean(m.focus, 60) || "not given"}<br>
             <strong>Biggest bottleneck:</strong> ${clean(m.bottleneck, 500) || "not given"}</p>
          <p><strong>Amount:</strong> ${amount}${creditLabel ? ` (${creditLabel} applied)` : ""}<br>
             <strong>Reference:</strong> ${ref}</p>
        `,
      }),
    ]);

    // Once the joining link is set, late payers get the joining email straight away.
    if (JOINING.link) {
      await resend.emails.send({
        from: `Shina Salako <${FROM}>`,
        to: [email],
        replyTo: REPLY_TO,
        subject: joiningSubject,
        html: joiningEmailHtml().replace(/\{\{name\}\}/g, firstName),
      }).catch((err) => console.error("Beyond You joining email failed:", err));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Beyond You registration error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
