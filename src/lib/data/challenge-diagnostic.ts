import { CHALLENGE_SALES_CLOSE } from "@/lib/challenge";

/**
 * While the 14-Day Founder Systems Challenge is open, the Founder Diagnostic
 * offers it as the next step, matched to the founder's weakest system, and
 * diagnostic takers get two follow-up emails inviting them to join.
 * Everything here switches itself off when joining closes (6pm, 23 January 2027).
 * {{name}} is replaced with the founder's escaped first name.
 */

export const CHALLENGE_URL = "https://shinasalako.com/entrepreneur-os/challenge";

export function challengeOpen(now = Date.now()): boolean {
  return now < CHALLENGE_SALES_CLOSE.getTime();
}

/** What the challenge does about each weakest system (from the challenge's own outcomes). */
export const challengeFit: Record<string, string> = {
  "The Builder": "you'll see where your time really goes and which decisions only you are making, then hand one of them on",
  "The Map": "you'll describe your best customer in one sentence and find out where your best customers really come from",
  "The Engine": "you'll work out your real margin and your cash for the next 30 days, so you know which work actually pays",
  "The Skeleton": "you'll write your first SOP and hand one task to someone else, so the business stops waiting for you",
  "The Loop": "you'll work through all five systems with your Momentum OS in mind, one 15-minute task at a time",
};

/** Plain names for the systems, as used in the challenge. */
export const systemNames: Record<string, string> = {
  "The Builder": "Founder OS",
  "The Map": "Market OS",
  "The Engine": "Model OS",
  "The Skeleton": "Management OS",
  "The Loop": "Momentum OS",
};

const details = `
  <p>It starts on Monday 11 January. Each morning for 14 days you get one task, about 15 minutes, with the workbook page that goes with it. There are three live Zoom calls with me and a members' WhatsApp group where you post DONE each day. It's &#8358;5,000.</p>
`;

const alreadyIn = `
  <p style="font-size:13px;color:#5b6b7d;">If you've already joined, thank you. Ignore this one and I'll see you on Day 1.</p>
  <p style="font-size:12px;color:#5b6b7d;">You're getting this because you took the Founder Diagnostic on shinasalako.com. Reply STOP and I won't send any more.</p>
`;

export function challengeInvite(weakest: string): { subject: string; body: string } {
  const sys = systemNames[weakest] ?? "your weakest system";
  return {
    subject: `Your diagnostic pointed to ${sys}. Here's a way to start fixing it.`,
    body: `
      <p>Hi {{name}},</p>
      <p>Over the last few days I've sent you one email for each of the five systems. Your diagnostic said <strong>${sys}</strong> is the one holding your business back most right now.</p>
      <p>Knowing that is useful. Doing something about it is what changes the business. So I want to invite you to the <strong>14-Day Founder Systems Challenge</strong>.</p>
      <p>In those two weeks ${challengeFit[weakest] ?? challengeFit["The Loop"]}. You finish with a one-page plan for what to fix first.</p>
      ${details}
      <p><a href="${CHALLENGE_URL}">See the 14 days and join the challenge</a></p>
      <p>Shina</p>
      ${alreadyIn}
    `,
  };
}

export function challengeLastCall(weakest: string): { subject: string; body: string } {
  const sys = systemNames[weakest] ?? "your weakest system";
  return {
    subject: "Joining the 14-Day Founder Systems Challenge closes at 6pm today",
    body: `
      <p>Hi {{name}},</p>
      <p>A short one. Joining the 14-Day Founder Systems Challenge closes at <strong>6pm today</strong>, Saturday 23 January.</p>
      <p>Your diagnostic pointed to <strong>${sys}</strong>. If you join today, your Day 1 email arrives tomorrow morning at 6am, and you work through all 14 days from there, one 15-minute task a day, with the members' WhatsApp group alongside you.</p>
      <p>It's &#8358;5,000.</p>
      <p><a href="${CHALLENGE_URL}">Join before 6pm</a></p>
      <p>Shina</p>
      ${alreadyIn}
    `,
  };
}

/** Invite: six days after the diagnostic (after the five-day series), never later than the day before the last call. */
const LAST_CALL_AT = new Date("2027-01-23T09:00:00+01:00");
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

export function challengeEmailTimes(now = Date.now()): { invite: Date | null; lastCall: Date | null } {
  if (!challengeOpen(now)) return { invite: null, lastCall: null };
  const inviteAt = Math.min(now + 6 * DAY, LAST_CALL_AT.getTime() - DAY);
  const invite = inviteAt > now + HOUR ? new Date(inviteAt) : null;
  // Resend schedules at most 30 days ahead.
  const lastCall = LAST_CALL_AT.getTime() > now + HOUR && LAST_CALL_AT.getTime() < now + 29.5 * DAY ? LAST_CALL_AT : null;
  return { invite, lastCall };
}
