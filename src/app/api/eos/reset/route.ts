import { Resend } from "resend";
import { NextResponse } from "next/server";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { validateEmail } from "@/lib/validation";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";

/**
 * POST /api/eos/reset  { name, email, phone? }
 * "Get notified" sign-up for Reset 3.0 (30 January 2027).
 * Saves the person to the Founder brand list, plus the Reset 3.0 segment
 * if RESEND_RESET_SEGMENT_ID is set, and lets Shina know.
 */
export async function POST(req: Request) {
  const { allowed } = rateLimit(getIP(req), "default");
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  try {
    const { name, email, phone } = await req.json();
    if (!name || !email || !validateEmail(String(email))) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const safeName = escapeHtml(String(name).trim().slice(0, 100));
    const firstName = escapeHtml(String(name).trim().split(/\s+/)[0] || "there");
    const safePhone = escapeHtml(String(phone || "").trim().slice(0, 40));

    await addToEmailList(cleanEmail, String(name), process.env.RESEND_RESET_SEGMENT_ID);

    await Promise.allSettled([
      resend.emails.send({
        from: `Shina Salako <${FROM}>`,
        to: [cleanEmail],
        replyTo: REPLY_TO,
        subject: "You're on the Reset 3.0 list",
        html: `
          <p>Hi ${firstName},</p>
          <p>Thank you. You'll be among the first to know when registration for <strong>Reset 3.0</strong> opens.</p>
          <p><strong>Saturday 30 January 2027, 9am to 3pm.</strong> Venue to be announced.</p>
          <p>The theme is <em>Put Your Dream to the Test</em>. It's a day for founders and dreamers who are ready to build, and it's also the launch of my book, <em>The Entrepreneur Operating System</em>.</p>
          <p>While you wait, take the 12-minute <a href="https://shinasalako.com/entrepreneur-os/diagnostic">Founder Diagnostic</a>. It shows which part of your business needs attention first.</p>
          <p>Shina</p>
        `,
      }),
      resend.emails.send({
        from: `Shina Salako Website <${FROM}>`,
        to: [process.env.RESEND_TO_EMAIL || "hello@shinasalako.com"],
        replyTo: cleanEmail,
        subject: `Reset 3.0 interest: ${safeName}`,
        html: `
          <p><strong>Name:</strong> ${safeName}<br>
             <strong>Email:</strong> ${escapeHtml(cleanEmail)}<br>
             <strong>Phone:</strong> ${safePhone || "not given"}</p>
        `,
      }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Reset interest error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
