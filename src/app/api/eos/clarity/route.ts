import { Resend } from "resend";
import { NextResponse } from "next/server";
import { getProduct } from "@/lib/registry";
import { CHALLENGE_CLARITY_CREDIT } from "@/lib/challenge";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { rateLimit, getIP } from "@/lib/rate-limit";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";

/**
 * POST /api/eos/clarity  { reference }
 *
 * Called after the Paystack popup reports success. The payment is checked
 * with Paystack's verify API before anything is sent, so nobody can trigger
 * a booking confirmation without paying. Booking details come from the
 * transaction metadata set at checkout.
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
      console.error("CLARITY verify failed:", verifyRes.status);
      return NextResponse.json({ error: "Could not verify payment" }, { status: 502 });
    }
    const { data } = await verifyRes.json();

    const product = getProduct("eos-clarity")!;
    const paid =
      data?.status === "success" &&
      data?.currency === "NGN" &&
      (Number(data?.amount) === product.amountNaira * 100 ||
        (data?.metadata?.challengeCredit === "yes" &&
          Number(data?.amount) === (product.amountNaira - CHALLENGE_CLARITY_CREDIT) * 100)) &&
      data?.metadata?.productId === "eos-clarity";
    if (!paid) {
      return NextResponse.json({ error: "Payment not confirmed" }, { status: 402 });
    }

    const m = data.metadata || {};
    const email: string = data.customer?.email;
    const name = escapeHtml(String(m.name || "there"));
    const firstName = escapeHtml(String(m.name || "there").trim().split(/\s+/)[0] || "there");
    const phone = escapeHtml(String(m.phone || ""));
    const focus = escapeHtml(String(m.focus || "Not sure yet"));
    const times = escapeHtml(String(m.times || ""));
    const note = escapeHtml(String(m.note || ""));
    const ref = escapeHtml(String(data.reference));

    await addToEmailList(email, String(m.name || ""));

    await Promise.allSettled([
      resend.emails.send({
        from: `Shina Salako <${FROM}>`,
        to: [email],
        replyTo: REPLY_TO,
        subject: "Your CLARITY call is booked",
        html: `
          <p>Hi ${firstName},</p>
          <p>Thank you. Your payment of &#8358;${(Number(data.amount) / 100).toLocaleString()} is confirmed and your 45-minute CLARITY call is booked.</p>
          <p><strong>What happens next:</strong> within one working day we will confirm your call time by WhatsApp and email, using the times you gave us.</p>
          <p><strong>Your preferred times:</strong> ${times || "not given"}<br>
             <strong>What you want to work on:</strong> ${focus}</p>
          <p><strong>Before the call:</strong> if you haven't yet, take the
             <a href="https://shinasalako.com/entrepreneur-os/diagnostic">Founder Diagnostic</a> (12 minutes).
             We'll start from your weakest system.</p>
          <p>If you join Beyond You within 14 days of the call, this fee counts towards it.</p>
          <p>Payment reference: ${ref}</p>
          <p>Shina</p>
        `,
      }),
      resend.emails.send({
        from: `Shina Salako Website <${FROM}>`,
        to: [process.env.RESEND_TO_EMAIL || "hello@shinasalako.com"],
        replyTo: email,
        subject: `New CLARITY booking: ${name} (paid)`,
        html: `
          <p><strong>Paid CLARITY call. Confirm a time within one working day.</strong></p>
          <p><strong>Name:</strong> ${name}<br>
             <strong>Email:</strong> ${escapeHtml(email)}<br>
             <strong>Phone / WhatsApp:</strong> ${phone}<br>
             <strong>Preferred times:</strong> ${times}<br>
             <strong>Focus:</strong> ${focus}<br>
             <strong>Notes:</strong> ${note}</p>
          <p><strong>Amount:</strong> &#8358;${(Number(data.amount) / 100).toLocaleString()}<br>
             <strong>Reference:</strong> ${ref}</p>
        `,
      }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("CLARITY booking error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
