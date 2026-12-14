import { Resend } from "resend";
import { NextResponse } from "next/server";
import { founderDiagnoses, founderSystemTags } from "@/lib/data/founder-diagnostic";
import { founderSequence, sequenceFooter, sequenceOrder } from "@/lib/data/founder-sequence";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { beyondYouFollowup, followupSendAt } from "@/lib/data/beyond-you-followup";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { validateEmail } from "@/lib/validation";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";
const DAY_MS = 24 * 60 * 60 * 1000;

export async function POST(req: Request) {
  const { allowed } = rateLimit(getIP(req), "diagnostic");
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  try {
    const { name, email, weakestOS, strongestOS, allScores } = await req.json();
    if (!email || !weakestOS || !validateEmail(String(email))) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const safeName = escapeHtml(String(name || "there").trim().split(/\s+/)[0] || "there");
    const safeWeakest = escapeHtml(String(weakestOS));
    const safeStrongest = escapeHtml(String(strongestOS || ""));
    const diag = founderDiagnoses[weakestOS];

    // 1. The result email (as before, with the out-of-date workshop link replaced).
    await resend.emails.send({
      from: `Shina Salako <${FROM}>`,
      to: [email],
      replyTo: REPLY_TO,
      subject: `Your Founder Diagnostic: the leak is in ${safeWeakest} (${founderSystemTags[weakestOS] ?? ""})`,
      html: `
        <p>Hi ${safeName},</p>
        <h2>Your diagnostic result: ${safeWeakest} (${founderSystemTags[weakestOS] ?? ""})</h2>
        <p>${diag ? diag.body : ""}</p>
        <p>${diag ? diag.action : ""}</p>
        <h3>Your strongest system</h3>
        <p>${safeStrongest}. Keep doing what you're doing here.</p>
        <h3>Your next step</h3>
        <p><strong>Want help choosing what to fix first?</strong> Book a <a href="https://shinasalako.com/entrepreneur-os/clarity">CLARITY call</a>: 45 minutes one-to-one (&#8358;25,000), and the fee counts towards Beyond You if you join within 14 days.</p>
        <p>Or read the full method: <a href="https://shinasalako.com/entrepreneur-os/book">The Entrepreneur Operating System</a>.</p>
        <p>Over the next five days, you'll receive one short email per operating system, starting with your weakest.</p>
        <p>Shina Salako</p>
      `,
    });

    // 2. Save them to the email list (never blocks the result).
    await addToEmailList(String(email), String(name || ""));

    // 3. Schedule the five-day series the result email promises.
    const order = sequenceOrder(String(weakestOS));
    await Promise.allSettled(
      order.map((system, i) => {
        const item = founderSequence[system];
        if (!item) return Promise.resolve();
        return resend.emails.send({
          from: `Shina Salako <${FROM}>`,
          to: [email],
          replyTo: REPLY_TO,
          subject: item.subject,
          html: item.body.replace(/\{\{name\}\}/g, safeName) + sequenceFooter,
          scheduledAt: new Date(Date.now() + (i + 1) * DAY_MS).toISOString(),
        });
      })
    );

    // 4. During the Beyond You launch, one follow-up about their weakest system after the series.
    const followup = beyondYouFollowup[String(weakestOS)];
    const followupAt = followupSendAt();
    if (followup && followupAt) {
      await resend.emails
        .send({
          from: `Shina Salako <${FROM}>`,
          to: [email],
          replyTo: REPLY_TO,
          subject: followup.subject,
          html: followup.body.replace(/\{\{name\}\}/g, safeName) + sequenceFooter,
          scheduledAt: followupAt.toISOString(),
        })
        .catch((err) => console.error("Beyond You follow-up failed:", err));
    }

    // 5. Notify Shina (as before).
    await resend.emails.send({
      from: `Shina Salako Website <${FROM}>`,
      to: [process.env.RESEND_TO_EMAIL || "enquiries@salcomms.com"],
      subject: `New diagnostic: ${escapeHtml(String(name || ""))} (${safeWeakest})`,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(String(name || ""))}</p>
        <p><strong>Email:</strong> ${escapeHtml(String(email))}</p>
        <p><strong>Weakest OS:</strong> ${safeWeakest}</p>
        <p><strong>Strongest OS:</strong> ${safeStrongest}</p>
        <p><strong>All scores:</strong> ${escapeHtml(JSON.stringify(allScores ?? {}))}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
