import { Resend } from "resend";
import { NextResponse } from "next/server";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { reminderSchedule, reminderWelcome } from "@/lib/data/challenge-reminder";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { validateEmail } from "@/lib/validation";
import { sendMetaLead } from "@/lib/meta-capi";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";

export async function POST(req: Request) {
  const { allowed } = rateLimit(getIP(req), "diagnostic");
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  try {
    const { name, email, leadEventId, trackConsent, trackFbclid } = await req.json();
    if (!email || !validateEmail(String(email))) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    const raw = String(name || "").trim().split(/\s+/)[0] || "there";
    const first = escapeHtml(raw.charAt(0).toUpperCase() + raw.slice(1));
    const fill = (html: string) => html.replace(/\{\{name\}\}/g, first);

    // 1. Confirmation now.
    await resend.emails.send({
      from: `Shina Salako <${FROM}>`,
      to: [String(email)],
      replyTo: REPLY_TO,
      subject: reminderWelcome.subject,
      html: fill(reminderWelcome.body),
    });

    // 2. The reminders: Saturday 9 January (starts Monday) and closing day.
    await Promise.allSettled(
      reminderSchedule().map((e) =>
        resend.emails
          .send({
            from: `Shina Salako <${FROM}>`,
            to: [String(email)],
            replyTo: REPLY_TO,
            subject: e.subject,
            html: fill(e.body),
            scheduledAt: e.at.toISOString(),
          })
          .catch((err) => console.error("Challenge reminder failed:", err))
      )
    );

    // 3. Email list, Meta lead, notify Shina.
    await addToEmailList(String(email), String(name || ""));
    await sendMetaLead(req, {
      email: String(email),
      name: String(name || ""),
      eventId: String(leadEventId || `remind-${Date.now()}`),
      consent: String(trackConsent || "none"),
      fbclid: trackFbclid ? String(trackFbclid) : undefined,
      contentName: "challenge_reminder",
    });
    await resend.emails.send({
      from: `Shina Salako Website <${FROM}>`,
      to: [process.env.RESEND_TO_EMAIL || "enquiries@salcomms.com"],
      replyTo: String(email),
      subject: `Challenge reminder request: ${escapeHtml(String(name || ""))}`,
      html: `<p><strong>${escapeHtml(String(name || ""))}</strong> (${escapeHtml(String(email))}) asked for a reminder about the 14-Day Founder Systems Challenge. They will get reminders on Sat 9 January and on closing day, 23 January.</p>`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
