import { Resend } from "resend";
import { NextResponse } from "next/server";
import { getProduct } from "@/lib/registry";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { BEYOND_YOU_PRODUCT_ID } from "@/lib/beyond-you-credit";
import { CLARITY_CREDIT, NEXT_COHORT } from "@/lib/data/beyond-you";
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
    const full = getProduct(BEYOND_YOU_PRODUCT_ID)!.amountNaira;
    const expected = m.clarityCredit === "yes" ? full - CLARITY_CREDIT : full;
    const paid =
      data?.status === "success" &&
      data?.currency === "NGN" &&
      Number(data?.amount) === expected * 100 &&
      m.productId === BEYOND_YOU_PRODUCT_ID;
    if (!paid) {
      return NextResponse.json({ error: "Payment not confirmed" }, { status: 402 });
    }

    const email: string = data.customer?.email;
    const clean = (v: unknown, max = 300) => escapeHtml(String(v ?? "").slice(0, max));
    const name = clean(m.name || "there", 100);
    const firstName = escapeHtml(String(m.name || "there").trim().split(/\s+/)[0] || "there");
    const ref = escapeHtml(String(data.reference));
    const amount = `&#8358;${expected.toLocaleString("en-NG")}`;
    const credit = m.clarityCredit === "yes";

    await addToEmailList(email, String(m.name || ""));

    await Promise.allSettled([
      resend.emails.send({
        from: `Shina Salako <${FROM}>`,
        to: [email],
        replyTo: REPLY_TO,
        subject: "Your place on Beyond You is confirmed",
        html: `
          <p>Hi ${firstName},</p>
          <p>Thank you. Your payment of ${amount}${credit ? " (with your CLARITY call credit)" : ""} is confirmed, and your place on <strong>Beyond You</strong> is reserved.</p>
          <p><strong>${NEXT_COHORT.dates}</strong><br>${NEXT_COHORT.format}. We'll email you the joining link and the timetable before the first day.</p>
          <p><strong>Before then:</strong> take the 12-minute <a href="https://shinasalako.com/entrepreneur-os/diagnostic">Founder Diagnostic</a> if you haven't yet. We'll use your score on Day 1, and again on Day 3 to see what changed.</p>
          <p>Block 7pm to 9pm (Lagos time) on all three evenings in your diary, and tell your team you'll be working on the business, not in it. If you have questions before then, just reply to this email.</p>
          <p>Please keep this email. Your payment reference is ${ref}.</p>
          <p>I'm looking forward to working with you,<br>Shina</p>
        `,
      }),
      resend.emails.send({
        from: `Shina Salako Website <${FROM}>`,
        to: [process.env.RESEND_TO_EMAIL || "hello@shinasalako.com"],
        replyTo: email,
        subject: `New Beyond You place: ${name} (paid ${expected.toLocaleString("en-NG")})`,
        html: `
          <p><strong>Paid Beyond You place, ${escapeHtml(String(NEXT_COHORT.dates))}.</strong></p>
          <p><strong>Name:</strong> ${name}<br>
             <strong>Email:</strong> ${escapeHtml(email)}<br>
             <strong>WhatsApp:</strong> ${clean(m.phone, 40)}<br>
             <strong>Business:</strong> ${clean(m.business, 200) || "not given"}<br>
             <strong>Team size:</strong> ${clean(m.team, 40) || "not given"}<br>
             <strong>Weakest system:</strong> ${clean(m.focus, 60) || "not given"}<br>
             <strong>Biggest bottleneck:</strong> ${clean(m.bottleneck, 500) || "not given"}</p>
          <p><strong>Amount:</strong> ${amount}${credit ? " (CLARITY credit applied)" : ""}<br>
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
