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
 * Free "Be a Magnet" eBook (lessons from RESET 2025), sent by email.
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
        subject: "Your free eBook: Be a Magnet",
        html: `
          <p>Hi ${firstName},</p>
          <p>Here is your copy of <strong>Be a Magnet: Lessons from RESET Conference 2025</strong>.</p>
          <p><a href="https://shinasalako.com/downloads/be-a-magnet-reset-2025.pdf">Download the eBook (PDF)</a></p>
          <p>Four talks and a fireside chat from last year's RESET, with a short "Reflect &amp; Act" section after each chapter. Don't skip those. A conference can inspire you for a day; what you do with it decides the rest of your year.</p>
          <p>This year we go further. <strong>Reset 3.0: Put Your Dream to the Test</strong> is on Saturday 30 January 2027, 9am to 3pm, and it's the launch of my book, <em>The Entrepreneur Operating System</em>. There are 80 seats.</p>
          <p><a href="https://shinasalako.com/entrepreneur-os/reset">Reserve your seat (&#8358;50,000)</a></p>
          <p>Shina</p>
        `,
      }),
      resend.emails.send({
        from: `Shina Salako Website <${FROM}>`,
        to: [process.env.RESEND_TO_EMAIL || "hello@shinasalako.com"],
        replyTo: cleanEmail,
        subject: `Free eBook download: ${safeName}`,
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
