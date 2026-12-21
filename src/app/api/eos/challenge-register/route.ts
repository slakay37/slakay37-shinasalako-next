import { Resend } from "resend";
import { NextResponse } from "next/server";
import { getProduct } from "@/lib/registry";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { rateLimit, getIP } from "@/lib/rate-limit";
import {
  CHALLENGE_CALLS,
  CHALLENGE_PRODUCT_ID,
  TRACKER_URL,
  WHATSAPP_GROUP_URL,
  WORKBOOK_URL,
  ZOOM_URL,
  challengeDayOne,
  formatLagosDay,
} from "@/lib/challenge";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";

/**
 * POST /api/eos/challenge-register  { reference }
 *
 * Called after the Paystack popup reports success for the Founder Systems Challenge.
 * Verifies the payment, adds the founder to the list, and sends the welcome email.
 * The 14 daily emails are sent by the founder-challenge scheduled function.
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
      console.error("Challenge verify failed:", verifyRes.status);
      return NextResponse.json({ error: "Could not verify payment" }, { status: 502 });
    }
    const { data } = await verifyRes.json();

    const product = getProduct(CHALLENGE_PRODUCT_ID)!;
    const paid =
      data?.status === "success" &&
      data?.currency === "NGN" &&
      Number(data?.amount) === product.amountNaira * 100 &&
      data?.metadata?.productId === CHALLENGE_PRODUCT_ID;
    if (!paid) {
      return NextResponse.json({ error: "Payment not confirmed" }, { status: 402 });
    }

    const m = data.metadata || {};
    const email: string = data.customer?.email;
    const name = escapeHtml(String(m.name || "there"));
    const firstName = escapeHtml(String(m.name || "there").trim().split(/\s+/)[0] || "there");
    const phone = escapeHtml(String(m.phone || ""));
    const ref = escapeHtml(String(data.reference));
    const dayOne = formatLagosDay(challengeDayOne(new Date(data.paid_at || Date.now())));

    await addToEmailList(email, String(m.name || ""));

    await Promise.allSettled([
      resend.emails.send({
        from: `Shina Salako <${FROM}>`,
        to: [email],
        replyTo: REPLY_TO,
        subject: "You're in: the 14-Day Founder Systems Challenge",
        html: `
          <p>Hi ${firstName},</p>
          <p>Thank you. Your payment of &#8358;${product.amountNaira.toLocaleString()} is confirmed and you're in the <strong>14-Day Founder Systems Challenge</strong>.</p>
          <p><strong>Your Day 1 email arrives on ${dayOne} at 6am.</strong> Each morning for 14 days you'll get one task, about 15 minutes, and the worksheet that goes with it.</p>
          <p><strong>Before Day 1:</strong></p>
          <ul>
            <li>Download your <a href="${WORKBOOK_URL}">challenge workbook</a>. Each day has its own page, and it ends with your one-page plan. The <a href="${TRACKER_URL}">one-page tracker</a> is there too if you like ticking boxes.</li>
            <li>${WHATSAPP_GROUP_URL ? `Join the <a href="${WHATSAPP_GROUP_URL}">members' WhatsApp group</a>. Post DONE there each day you finish.` : "Look out for the link to the members' WhatsApp group, which I'll email you before the kick-off call. You'll post DONE there each day you finish."}</li>
            <li>Block 15 minutes every morning for the next two weeks. Same time each day works best.</li>
          </ul>
          <p><strong>Live calls on Zoom</strong> (7pm Lagos time):</p>
          <ul>
            ${CHALLENGE_CALLS.map((c) => `<li>${c.name}: ${c.when}</li>`).join("")}
          </ul>
          <p>${ZOOM_URL ? `Join all three with this link: <a href="${ZOOM_URL}">${ZOOM_URL}</a>. Bring your workbook.` : "I'll email the Zoom link on the morning of each call. Bring your workbook."}</p>
          <p>Please keep this email. Your payment reference is ${ref}.</p>
          <p>See you on Day 1,<br>Shina</p>
        `,
      }),
      resend.emails.send({
        from: `Shina Salako Website <${FROM}>`,
        to: [process.env.RESEND_TO_EMAIL || "hello@shinasalako.com"],
        replyTo: email,
        subject: `New challenge member: ${name} (paid)`,
        html: `
          <p><strong>Name:</strong> ${name}<br>
             <strong>Email:</strong> ${escapeHtml(email)}<br>
             <strong>WhatsApp:</strong> ${phone || "not given"}</p>
          <p><strong>Amount:</strong> &#8358;${product.amountNaira.toLocaleString()}<br>
             <strong>Day 1:</strong> ${escapeHtml(dayOne)}<br>
             <strong>Reference:</strong> ${ref}</p>
        `,
      }),
    ]);

    return NextResponse.json({ success: true, dayOne });
  } catch (error) {
    console.error("Challenge registration error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
