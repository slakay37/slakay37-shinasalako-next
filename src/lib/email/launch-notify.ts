import { escapeHtml } from "@/lib/email/list";
import { launchItems, launchSystems, lightFor, type LaunchResult } from "@/lib/data/launch-readiness";

const NAVY = "#13294B";
const ORANGE = "#FF6B00";
const MUTED = "#5B6B7D";

function bar(pct: number) {
  const color = pct <= 30 ? "#E53935" : pct <= 50 ? "#FB8C00" : pct <= 70 ? "#F9A825" : "#43A047";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF2F7;border-radius:6px"><tr><td width="${Math.max(pct, 2)}%" style="background:${color};height:10px;border-radius:6px;font-size:0;line-height:0">&nbsp;</td><td style="font-size:0;line-height:0">&nbsp;</td></tr></table>`;
}

function dot(score: number) {
  const l = lightFor(score);
  return `<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${l.color};vertical-align:middle"></span>`;
}

/** The email Shina receives when someone completes the Launch Readiness Test. */
export function launchNotifyEmail(opts: { name: string; email: string; answers: number[]; r: LaunchResult }) {
  const { answers, r } = opts;
  const cap = (s: string) => s.trim().split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  opts = { ...opts, name: cap(opts.name) };
  const name = escapeHtml(opts.name.trim() || "Someone");
  const first = escapeHtml(opts.name.trim().split(/\s+/)[0] || "there");
  const email = escapeHtml(opts.email.trim());
  const when = new Date().toLocaleString("en-GB", { timeZone: "Africa/Lagos", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const weakest = [...r.systems].sort((a, b) => a.pct - b.pct)[0];
  const strongest = [...r.systems].sort((a, b) => b.pct - a.pct)[0];
  const topGaps = r.gaps.slice(0, 3);

  // A ready-to-send personal follow-up, in Shina's voice.
  const gapLine = r.mustRed.length
    ? `I noticed ${r.mustRed.map((m) => m.name.replace(/^Your /, "your ")).join(" and ")} came out red. That is one of the must-haves, and it is worth sorting out before you put serious money in.`
    : topGaps.length
    ? `I noticed ${topGaps[0].name.replace(/^Your /, "your ")} is where you have the most room to grow.`
    : `You scored well across the board, which is encouraging.`;
  const followBody = `Hi ${opts.name.trim().split(/\s+/)[0] || "there"},

Thank you for taking the Launch Readiness Test. You scored ${r.score} out of 100, and your strongest system is ${strongest.id} (${strongest.name}).

${gapLine.replace(/&#9733;/g, "")}

If it would help, I am happy to go through your result with you on a CLARITY call and turn your gaps into a clear 90-day plan: https://shinasalako.com/entrepreneur-os/clarity

What are you planning to launch, and when?

Rooting for you,
Shina`;
  const mailto = `mailto:${encodeURIComponent(opts.email.trim())}?subject=${encodeURIComponent("Your Launch Readiness result")}&body=${encodeURIComponent(followBody)}`;

  const systemRows = r.systems
    .map(
      (s) => `<tr>
        <td style="padding:8px 0;width:44%;font-size:14px"><strong style="color:${NAVY}">${s.id}</strong><br><span style="color:${MUTED};font-size:12px">${s.name}${s.id === weakest.id ? " &middot; weakest" : ""}</span></td>
        <td style="padding:8px 12px 8px 0">${bar(s.pct)}</td>
        <td style="padding:8px 0;width:44px;text-align:right;font-weight:bold;color:${NAVY};font-size:14px">${s.pct}%</td>
      </tr>`
    )
    .join("");

  const answerRows = launchSystems
    .map((s) => {
      const rows = launchItems
        .map((it, i) => (it.system === s.id ? { it, score: answers[i] } : null))
        .filter(Boolean)
        .map(
          (x) => `<tr><td style="padding:4px 0;font-size:13px;color:#1A1A1A">${dot(x!.score)}&nbsp; ${x!.it.name}${x!.it.mustHave ? " &#9733;" : ""}</td><td style="padding:4px 0;text-align:right;font-size:13px;color:${MUTED}">${x!.score}/5</td></tr>`
        )
        .join("");
      return `<tr><td colspan="2" style="padding:12px 0 4px;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${ORANGE}">${s.id} &middot; ${s.name}</td></tr>${rows}`;
    })
    .join("");

  const gapList = topGaps.length
    ? topGaps.map((g) => `<li style="margin:4px 0">${dot(g.score)}&nbsp; <strong>${g.name}</strong>${g.mustHave ? " &#9733;" : ""} <span style="color:${MUTED}">(${g.system}, ${g.score}/5)</span></li>`).join("")
    : `<li>No reds or ambers.</li>`;

  const subject = `New Launch Readiness Test: ${name}, ${r.score}/100 (${r.band.name})${r.mustRed.length ? ", must-have red" : ""}`;

  const html = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#EBF3FB;font-family:Arial,Helvetica,sans-serif;color:#1A1A1A">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EBF3FB;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:12px;overflow:hidden">

<tr><td style="background:${NAVY};padding:22px 26px">
  <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${ORANGE};font-weight:bold">New lead &middot; Launch Readiness Test</p>
  <p style="margin:8px 0 0;font-size:22px;color:#FFFFFF;font-weight:bold">${name}</p>
  <p style="margin:4px 0 0;font-size:14px;color:#C9D4E6"><a href="mailto:${email}" style="color:#FFFFFF">${email}</a> &middot; ${when}</p>
</td></tr>

<tr><td style="padding:24px 26px 8px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td style="width:110px;vertical-align:middle"><p style="margin:0;font-size:46px;font-weight:bold;color:${NAVY};line-height:1">${r.score}</p><p style="margin:2px 0 0;font-size:11px;letter-spacing:1px;color:${MUTED}">OUT OF 100</p></td>
    <td style="vertical-align:middle"><span style="display:inline-block;background:${r.band.color};color:#FFFFFF;font-weight:bold;font-size:14px;padding:6px 14px;border-radius:20px">${r.band.name}</span>
    <p style="margin:8px 0 0;font-size:13px;color:${MUTED}">Strongest: ${strongest.id} (${strongest.pct}%) &middot; Weakest: ${weakest.id} (${weakest.pct}%)</p></td>
  </tr></table>
  ${r.mustRed.length ? `<p style="margin:16px 0 0;background:#FFF4EC;border-left:4px solid ${ORANGE};padding:10px 12px;font-size:14px"><strong>Red must-have: ${r.mustRed.map((m) => m.name).join(", ")}.</strong> This holds the result at "Not yet".</p>` : ""}
</td></tr>

<tr><td style="padding:16px 26px 0"><p style="margin:0 0 4px;font-size:16px;font-weight:bold;color:${NAVY}">Five systems</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${systemRows}</table></td></tr>

<tr><td style="padding:16px 26px 0"><p style="margin:0 0 4px;font-size:16px;font-weight:bold;color:${NAVY}">Biggest gaps</p><ul style="margin:0;padding-left:0;list-style:none;font-size:14px">${gapList}</ul></td></tr>

<tr><td style="padding:22px 26px 0">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF4EC;border:1px solid #FFD2B0;border-radius:10px"><tr><td style="padding:16px 18px">
    <p style="margin:0 0 6px;font-size:15px;font-weight:bold;color:${NAVY}">Suggested next step</p>
    <p style="margin:0 0 12px;font-size:14px;color:#33404D">Send ${first} a short personal note within 24 hours. It opens a ready-made email in your mail app that you can edit before sending.</p>
    <a href="${mailto}" style="display:inline-block;background:${ORANGE};color:#FFFFFF;text-decoration:none;font-weight:bold;font-size:14px;padding:11px 20px;border-radius:6px">Reply to ${first} &rarr;</a>
  </td></tr></table>
</td></tr>

<tr><td style="padding:22px 26px 8px"><p style="margin:0;font-size:16px;font-weight:bold;color:${NAVY}">All 25 answers</p><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${answerRows}</table></td></tr>

<tr><td style="padding:18px 26px 24px;font-size:12px;color:${MUTED};border-top:1px solid #EEF2F7">They have been added to your email list and received their result with the Launch Readiness Kit. &#9733; = must-have. Colours: red 1 to 2, amber 3, green 4 to 5.</td></tr>
</table></td></tr></table></body></html>`;

  return { subject, html };
}
