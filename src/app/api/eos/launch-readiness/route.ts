import { Resend } from "resend";
import { NextResponse } from "next/server";
import { addToEmailList, escapeHtml } from "@/lib/email/list";
import { LAUNCH_KIT, launchItems, lightFor, scoreLaunch } from "@/lib/data/launch-readiness";
import { rateLimit, getIP } from "@/lib/rate-limit";
import { validateEmail } from "@/lib/validation";
import { sendMetaLead } from "@/lib/meta-capi";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
const REPLY_TO = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";
const SITE = "https://shinasalako.com";

export async function POST(req: Request) {
  const { allowed } = rateLimit(getIP(req), "diagnostic");
  if (!allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  try {
    const { name, email, answers, leadEventId, trackConsent, trackFbclid } = await req.json();
    const valid =
      Array.isArray(answers) &&
      answers.length === launchItems.length &&
      answers.every((a: unknown) => Number.isInteger(a) && (a as number) >= 1 && (a as number) <= 5);
    if (!email || !validateEmail(String(email)) || !valid) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const r = scoreLaunch(answers as number[]);
    const firstName = escapeHtml(String(name || "there").trim().split(/\s+/)[0] || "there");
    const fixes = (r.gaps.length ? r.gaps : r.strengths.slice(-2)).slice(0, 3);

    const systemRows = r.systems
      .map((s) => `<tr><td style="padding:6px 12px 6px 0">${s.id} <span style="color:#5b6b7d">(${s.name})</span></td><td style="padding:6px 0;font-weight:bold">${s.pct}%</td></tr>`)
      .join("");
    const fixBlocks = fixes
      .map(
        (x) => `<p style="margin:16px 0 4px"><strong>${x.name}${x.mustHave ? " &#9733;" : ""}</strong> <span style="color:#5b6b7d">(${x.system}, ${lightFor(x.score).label})</span></p>
<ul style="margin:0;padding-left:20px">${x.checks.map((c) => `<li>${c}</li>`).join("")}</ul>`
      )
      .join("");
    const mustWarning = r.mustRed.length
      ? `<p style="background:#fff4ec;border-left:4px solid #ff6b00;padding:12px 14px"><strong>Must-have in the red: ${r.mustRed.map((m) => m.name).join(", ")}.</strong> These are the gaps that most often sink a new business, so your result stays at "Not yet" until ${r.mustRed.length > 1 ? "they are" : "it is"} at least amber.</p>`
      : "";

    // 1. The result and the kit.
    await resend.emails.send({
      from: `Shina Salako <${FROM}>`,
      to: [email],
      replyTo: REPLY_TO,
      subject: `Your Launch Readiness result: ${r.score}/100, ${r.band.name}`,
      html: `
        <p>Hi ${firstName},</p>
        <p>Thank you for taking the Launch Readiness Test. Here is your result.</p>
        <h2 style="margin:20px 0 6px">${r.score} out of 100: ${r.band.name}</h2>
        <p>${r.band.advice}</p>
        ${mustWarning}
        <h3>Your five systems</h3>
        <table style="border-collapse:collapse">${systemRows}</table>
        <h3>${r.gaps.length ? "What to fix first" : "What to keep strong"}</h3>
        ${fixBlocks}
        <h3>Your Launch Readiness Kit</h3>
        <ul>
          <li><a href="${SITE}${LAUNCH_KIT.spreadsheet}">The scoring spreadsheet</a>: retest in 30, 60 and 90 days and watch the colours change</li>
          <li><a href="${SITE}${LAUNCH_KIT.guide}">The scoring guide</a>: what a 1, a 3 and a 5 look like for every question</li>
          <li><a href="${SITE}${LAUNCH_KIT.checklist}">The startup checklist</a>: 75 practical checks, plus setting up properly in Nigeria</li>
        </ul>
        <h3>Your next step</h3>
        <p>A low score is not a verdict on you. It is a list of what to fix before your money is at risk. If you would like help turning your gaps into a 90-day plan, book a <a href="${SITE}/entrepreneur-os/clarity">CLARITY call</a>: 45 minutes one-to-one (&#8358;25,000).</p>
        <p>Or read the full method in <a href="${SITE}/entrepreneur-os/book">The Entrepreneur Operating System</a>.</p>
        <p>You will also receive my Tuesday founder letter. You can unsubscribe at any time.</p>
        <p>Rooting for you,<br>Shina Salako</p>
      `,
    });

    // 2. Save them to the email list (never blocks the result).
    await addToEmailList(String(email), String(name || ""));

    // 3. Report the sign-up to Meta from the server (skipped if they declined cookies).
    await sendMetaLead(req, {
      email: String(email),
      name: String(name || ""),
      eventId: String(leadEventId || `launch-${Date.now()}`),
      consent: String(trackConsent || "none"),
      fbclid: trackFbclid ? String(trackFbclid) : undefined,
      contentName: "launch_readiness_test",
    });

    // 4. Notify Shina.
    await resend.emails.send({
      from: `Shina Salako Website <${FROM}>`,
      to: [process.env.RESEND_TO_EMAIL || "enquiries@salcomms.com"],
      subject: `New Launch Readiness Test: ${escapeHtml(String(name || ""))} (${r.score}, ${r.band.name})`,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(String(name || ""))}</p>
        <p><strong>Email:</strong> ${escapeHtml(String(email))}</p>
        <p><strong>Score:</strong> ${r.score}/100, ${r.band.name}</p>
        <p><strong>Systems:</strong> ${r.systems.map((s) => `${s.id} ${s.pct}%`).join(", ")}</p>
        <p><strong>Red must-haves:</strong> ${r.mustRed.map((m) => m.name).join(", ") || "none"}</p>
        <p><strong>Top gaps:</strong> ${r.gaps.slice(0, 3).map((g) => g.name).join(", ") || "none"}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
