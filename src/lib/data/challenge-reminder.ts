import { CHALLENGE_SALES_CLOSE } from "@/lib/challenge";
import { CHALLENGE_URL } from "@/lib/data/challenge-diagnostic";

/**
 * "Remind me" emails for challenge page visitors who are not ready to pay yet.
 * {{name}} is replaced with the visitor's escaped first name.
 */

const footer = `
  <p style="font-size:13px;color:#5b6b7d;">If you've already joined, thank you. Ignore this one and I'll see you on Day 1.</p>
  <p style="font-size:12px;color:#5b6b7d;">You're getting this because you asked for a reminder about the challenge on shinasalako.com. Reply STOP and I won't send any more.</p>
`;

export const reminderWelcome = {
  subject: "Your reminder is set: the 14-Day Founder Systems Challenge",
  body: `
    <p>Hi {{name}},</p>
    <p>Thank you. I'll remind you before the 14-Day Founder Systems Challenge starts on <strong>Monday 11 January</strong>.</p>
    <p>Here is what it is, in short: one task a day for 14 days, about 15 minutes each, to find what is holding your business back and fix the first part of it. Three live Zoom calls with me, a workbook and a members' WhatsApp group. It's &#8358;5,000, with a full refund after Day 3 if it isn't useful.</p>
    <p><strong>A free first step while you wait:</strong> take the <a href="https://shinasalako.com/entrepreneur-os/diagnostic">Founder Diagnostic</a>. It takes about 12 minutes and names the one system holding your business back most right now. Not launched yet? Take the <a href="https://shinasalako.com/entrepreneur-os/ready">Launch Readiness Test</a> instead.</p>
    <p>Whenever you're ready: <a href="${CHALLENGE_URL}#join">join the challenge here</a>.</p>
    <p>Shina</p>
    ${footer}
  `,
};

export const reminderStartsMonday = {
  subject: "The 14-Day Founder Systems Challenge starts on Monday",
  body: `
    <p>Hi {{name}},</p>
    <p>Here is the reminder you asked for. The 14-Day Founder Systems Challenge starts this <strong>Monday, 11 January</strong>, and the kick-off call is tomorrow, Sunday, at 7pm Lagos time.</p>
    <p>For 14 mornings you get one task, about 15 minutes, with the workbook page that goes with it. By Day 14 you will know which system is leaking, where your time really goes, your real margin and your cash for the next 30 days, and you will have written your first SOP and handed one task to someone else.</p>
    <p>It's &#8358;5,000, and if the first three days aren't useful, I'll refund you in full.</p>
    <p><a href="${CHALLENGE_URL}#join">Join before Monday</a></p>
    <p>Shina</p>
    ${footer}
  `,
};

export const reminderLastCall = {
  subject: "Joining the 14-Day Founder Systems Challenge closes at 6pm today",
  body: `
    <p>Hi {{name}},</p>
    <p>A short one. Joining the 14-Day Founder Systems Challenge closes at <strong>6pm today</strong>, Saturday 23 January.</p>
    <p>Join today and your Day 1 email arrives tomorrow at 6am. You work through all 14 days from there, one 15-minute task a day, with the members' WhatsApp group alongside you.</p>
    <p>It's &#8358;5,000.</p>
    <p><a href="${CHALLENGE_URL}#join">Join before 6pm</a></p>
    <p>Shina</p>
    ${footer}
  `,
};

const STARTS_MONDAY_AT = new Date("2027-01-09T10:00:00+01:00");
const LAST_CALL_AT = new Date("2027-01-23T09:00:00+01:00");
const HOUR = 60 * 60 * 1000;

/** Which reminders to schedule now (Resend schedules at most 30 days ahead). */
export function reminderSchedule(now = Date.now()) {
  const ok = (d: Date) => d.getTime() > now + HOUR && d.getTime() < now + 29.5 * 24 * HOUR && now < CHALLENGE_SALES_CLOSE.getTime();
  return [
    ok(STARTS_MONDAY_AT) ? { ...reminderStartsMonday, at: STARTS_MONDAY_AT } : null,
    ok(LAST_CALL_AT) ? { ...reminderLastCall, at: LAST_CALL_AT } : null,
  ].filter(Boolean) as { subject: string; body: string; at: Date }[];
}
