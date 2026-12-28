import { Resend } from "resend";
import { NextResponse } from "next/server";
import { getProduct } from "@/lib/registry";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { resetVenueText } from "@/lib/data/reset";
import { RESET_CODES, RESET_CODE_PRICE, normaliseCode } from "@/lib/reset-codes";

const resend = new Resend(process.env.RESEND_API_KEY);
// Resend segment "Reset 3.0 ticket holders" (paid tickets only; the 31 Jan thank-you email goes to it).
const RESET_TICKET_SEGMENT_ID = "cb718006-31e2-4ffb-8b9e-a4f99be51545";
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";

/**
 * POST /api/eos/reset-register  { reference }
 *
 * Called after the Paystack popup reports success for a Reset 3.0 ticket.
 * The payment is checked with Paystack's verify API before the ticket
 * confirmation and the team alert are sent.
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
      console.error("Reset verify failed:", verifyRes.status);
      return NextResponse.json({ error: "Could not verify payment" }, { status: 502 });
    }
    const { data } = await verifyRes.json();

    const product = getProduct("reset-3-ticket")!;
    // A code is checked for expiry when the payment starts; here we only need it to be one of ours.
    const code = normaliseCode(data?.metadata?.discountCode);
    const usedCode = code && code in RESET_CODES ? code : "";
    const expectedNaira = usedCode ? RESET_CODE_PRICE : product.amountNaira;
    const paid =
      data?.status === "success" &&
      data?.currency === "NGN" &&
      Number(data?.amount) === expectedNaira * 100 &&
      data?.metadata?.productId === "reset-3-ticket";
    if (!paid) {
      return NextResponse.json({ error: "Payment not confirmed" }, { status: 402 });
    }

    const m = data.metadata || {};
    const email: string = data.customer?.email;
    const name = escapeHtml(String(m.name || "there"));
    const firstName = escapeHtml(String(m.name || "there").trim().split(/\s+/)[0] || "there");
    const phone = escapeHtml(String(m.phone || ""));
    const business = escapeHtml(String(m.business || ""));
    const ref = escapeHtml(String(data.reference));

    await addToEmailList(email, String(m.name || ""), RESET_TICKET_SEGMENT_ID);

    await Promise.allSettled([
      resend.emails.send({
        from: `Shina Salako <${FROM}>`,
        to: [email],
        replyTo: REPLY_TO,
        subject: "Your Reset 3.0 seat is confirmed",
        html: `
          <p>Hi ${firstName},</p>
          <p>Thank you. Your payment of &#8358;${expectedNaira.toLocaleString()} is confirmed and your seat at <strong>Reset 3.0</strong> is reserved.</p>
          <p><strong>Saturday 30 January 2027, 9am to 3pm.</strong><br>
             Venue: ${resetVenueText() ? escapeHtml(resetVenueText()!) : "we'll email it to you as soon as it's confirmed."}</p>
          <p>The theme is <em>Put Your Dream to the Test</em>. Come with the dream you are working on. You'll leave knowing what to build first, and the day is also the launch of my book, <em>The Entrepreneur Operating System</em>.</p>
          <p><strong>Your free gifts:</strong></p>
          <ul>
            <li><a href="https://shinasalako.com/downloads/be-a-magnet-reset-2025.pdf">Be a Magnet</a>, the lessons from RESET 2025. Read it before the day.</li>
            <li><a href="https://shinasalako.com/downloads/founders-desk-kit-b3e8419d.pdf"><strong>The Founder's Desk Kit</strong></a>: 41 one-page sheets to plan your business and your week, in one download. Print <em>My Dream on One Page</em> and <em>Put Your Dream to the Test</em> and bring them with you: we'll use them on the day.</li>
            <li><a href="https://shinasalako.com/downloads/founder-time-audit-7c41e2.xlsx"><strong>Where My Week Really Goes</strong></a>: a founder time audit spreadsheet. Log one week, and it shows where your hours go and how many you could hand over. Opens in Excel or Google Sheets.</li>
          </ul>
          <p><strong>Also before the day:</strong> take the 12-minute <a href="https://shinasalako.com/entrepreneur-os/diagnostic">Founder Diagnostic</a> so you know which part of your business needs attention first.</p>
          <p>Please keep this email. Your payment reference is ${ref}.</p>
          <p>See you there,<br>Shina</p>
        `,
      }),
      resend.emails.send({
        from: `Shina Salako Website <${FROM}>`,
        to: [process.env.RESEND_TO_EMAIL || "hello@shinasalako.com"],
        replyTo: email,
        subject: `New Reset 3.0 registration: ${name} (paid)`,
        html: `
          <p><strong>Name:</strong> ${name}<br>
             <strong>Email:</strong> ${escapeHtml(email)}<br>
             <strong>Phone / WhatsApp:</strong> ${phone}<br>
             <strong>Business:</strong> ${business || "not given"}</p>
          <p><strong>Amount:</strong> &#8358;${expectedNaira.toLocaleString()}<br>
             <strong>Discount code:</strong> ${usedCode ? `${usedCode} (${escapeHtml(RESET_CODES[usedCode])})` : "none"}<br>
             <strong>Reference:</strong> ${ref}</p>
        `,
      }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Reset registration error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
