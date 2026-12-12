import { Resend } from "resend";
import { NextResponse } from "next/server";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { validateEmail } from "@/lib/validation";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";

/**
 * POST /api/eos/beyond-you
 * Beyond You application. Confirms receipt to the founder, saves them to the
 * Founder brand list and sends Shina the full application.
 */
export async function POST(req: Request) {
  const { allowed } = rateLimit(getIP(req), "default");
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  try {
    const body = await req.json();
    const { name, email, phone, business, team, focus, bottleneck, clarity } = body ?? {};
    if (!name || !email || !validateEmail(String(email)) || !phone || !business || !bottleneck) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const clean = (v: unknown, max = 500) => escapeHtml(String(v ?? "").trim().slice(0, max));
    const cleanEmail = String(email).trim().toLowerCase();
    const firstName = clean(String(name).trim().split(/\s+/)[0] || "there", 60);

    await addToEmailList(cleanEmail, String(name));

    await Promise.allSettled([
      resend.emails.send({
        from: `Shina Salako <${FROM}>`,
        to: [cleanEmail],
        replyTo: REPLY_TO,
        subject: "Your Beyond You application is in",
        html: `
          <p>Hi ${firstName},</p>
          <p>Thank you for applying for <strong>Beyond You</strong>, the three days where we put the five systems of <em>The Entrepreneur Operating System</em> to work in your business.</p>
          <p>I read every application myself. You'll hear from us within two working days by email and WhatsApp, either with a short call to check the fit or with the next steps to join.</p>
          <p>If you haven't taken the Founder Diagnostic yet, please do it before we speak. It takes about 12 minutes and shows which system is holding your business back.</p>
          <p><a href="https://shinasalako.com/entrepreneur-os/diagnostic">Take the Founder Diagnostic</a></p>
          <p>Shina</p>
        `,
      }),
      resend.emails.send({
        from: `Shina Salako Website <${FROM}>`,
        to: [process.env.RESEND_TO_EMAIL || "hello@shinasalako.com"],
        replyTo: cleanEmail,
        subject: `New Beyond You application: ${clean(name, 100)}`,
        html: `
          <p><strong>Name:</strong> ${clean(name, 100)}<br>
             <strong>Email:</strong> ${clean(cleanEmail, 200)}<br>
             <strong>WhatsApp:</strong> ${clean(phone, 40)}<br>
             <strong>Business:</strong> ${clean(business, 300)}<br>
             <strong>Team size:</strong> ${clean(team, 40) || "not given"}<br>
             <strong>System holding them back:</strong> ${clean(focus, 60) || "Not sure yet"}<br>
             <strong>Had a CLARITY call:</strong> ${clean(clarity, 20) || "not given"}</p>
          <p><strong>What still depends on them:</strong><br>${clean(bottleneck, 2000).replace(/\n/g, "<br>")}</p>
        `,
      }),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Beyond You application error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
