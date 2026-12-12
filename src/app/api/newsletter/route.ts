import { Resend } from "resend";
import { NextResponse } from "next/server";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { validateEmail } from "@/lib/validation";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";

/**
 * POST /api/newsletter  { name, email }
 * Adds the person to the founder list (the Tuesday Letter goes to that list),
 * sends a welcome email and lets Shina know.
 */
export async function POST(req: Request) {
  const { allowed } = rateLimit(getIP(req), "default");
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  try {
    const { name, email } = await req.json();
    if (!name || !email || !validateEmail(String(email))) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    const cleanEmail = String(email).trim().toLowerCase();
    const safeName = escapeHtml(String(name).trim().slice(0, 100));
    const firstName = escapeHtml(String(name).trim().split(/\s+/)[0] || "there");

    const listResult = await addToEmailList(cleanEmail, String(name));

    await Promise.allSettled([
      resend.emails.send({
        from: `Shina Salako <${FROM}>`,
        to: [cleanEmail],
        replyTo: REPLY_TO,
        subject: "You're in: the Tuesday Letter",
        html: `
          <p>Hi ${firstName},</p>
          <p>Thank you for joining the Tuesday Letter. Every Tuesday morning you'll get one short letter from me: a real story from building my own business, the lesson in it, and one thing to do that week.</p>
          <p>I started my first business in 2009 with &#8358;30,000 my neighbour gave me. Years later I became the busiest employee in my own company. I write so that you can gain some mileage from my experience and avoid the mistakes I made.</p>
          <p><strong>One thing to do before Tuesday:</strong> take the free <a href="https://shinasalako.com/entrepreneur-os/diagnostic">Founder Diagnostic</a>. It takes about 12 minutes and shows you which of the five systems is holding your business back.</p>
          <p>If you ever have a question, just reply to any letter. I read them.</p>
          <p>Shina</p>
        `,
      }),
      resend.emails.send({
        from: `Shina Salako Website <${FROM}>`,
        to: [process.env.RESEND_TO_EMAIL || "hello@shinasalako.com"],
        replyTo: cleanEmail,
        subject: `New newsletter subscriber: ${safeName}${listResult === "existing" ? " (already on the list)" : ""}`,
        html: `<p><strong>Name:</strong> ${safeName}<br><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>`,
      }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter signup error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
