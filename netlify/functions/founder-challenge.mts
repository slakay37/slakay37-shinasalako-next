/**
 * 14-Day Founder Systems Challenge: sends each member the day's email at 6am Lagos time.
 * Members are read from Paystack (metadata.productId "founder-challenge-2027-01"), so no database.
 * Day 1 is Monday 11 January 2027. Anyone who pays after that starts the next morning
 * (keep in step with src/lib/challenge.ts). Standalone on purpose: no imports from the Next.js app.
 */
const PRODUCT_ID = "founder-challenge-2027-01";
const START = Date.parse("2027-01-11T06:00:00+01:00");
const DAY = 24 * 60 * 60 * 1000;
const SITE = "https://shinasalako.com";
const DL = `${SITE}/downloads`;
const DIAGNOSTIC = `${SITE}/entrepreneur-os/diagnostic`;
const BEYOND = `${SITE}/entrepreneur-os/beyond-you`;
const CLARITY = `${SITE}/entrepreneur-os/clarity`;

type Email = { subject: string; body: string; example?: string; ownReply?: boolean };

const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const WORKBOOK = `${DL}/founder-challenge-workbook.pdf`;
// Members-only link (keep in step with src/lib/challenge.ts). The Zoom link is posted in the group on call days, never emailed.
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/HFqXv44UdiV7V52IWL7lnk";
const done = WHATSAPP_GROUP_URL
  ? `<p>Post DONE in the ${link(WHATSAPP_GROUP_URL, "members' WhatsApp group")} when you finish, or reply to this email.</p>`
  : `<p>Post DONE in the members' WhatsApp group when you finish, or reply to this email.</p>`;

const DAYS: Email[] = [
  {
    subject: "Day 1: where is your business leaking?",
    body: `<p>Welcome to Day 1. For the next 14 mornings you will get one task, about 15 minutes each.</p>
<p>Every business runs on five systems: the founder, the market, the money model, the management and the momentum. When one is weak, the others pay for it. Today you find out which one is costing you most.</p>
<p><strong>Today's task:</strong> take the ${link(DIAGNOSTIC, "Founder Diagnostic")} and write down your score and your weakest system.</p>
<p>Keep that score somewhere safe. You will take it again on Day 14.</p>`,
  },
  {
    subject: "Day 2: what did you do yesterday that someone else could have done?",
    body: `<p>When I started in 2009 I was everything in my business. It felt like commitment. Really, it was a ceiling.</p>
<p><strong>Today's task:</strong> list everything you did yesterday. Next to each item, write one of two things: "only I can do this" or "someone else could".</p>
<p>Be honest. Most founders are surprised by the second list.</p>`,
    example: "When I was the bottleneck, I was still doing approvals and device configurations from my phone while on a trip to Dubai. Most of that could have been done by someone else with clear steps.",
  },
  {
    subject: "Day 3: the three decisions everyone waits for you to make",
    body: `<p>There was a time my staff could not send a simple email without my yes. I was on a trip abroad and still approving configurations from my phone.</p>
<p><strong>Today's task:</strong> write down the three decisions your team waits for you to make most often.</p>
<p>Don't fix them yet. Just name them. Naming the bottleneck is the first step to removing it.</p>`,
    example: "Mine used to be approving leave requests, approving emails before they went to a client, and setting up client configurations. Today the team leads approve leave and I am only copied.",
  },
  {
    subject: "Day 4: three sentences about the business you are building",
    body: `<p>Systems only make sense when you know what they are for.</p>
<p><strong>Today's task:</strong> write three sentences about your business three years from now. What does it do, who does it serve, and what is your role in it?</p>
<p>If you want more room, use the ${link(`${DL}/founder-growth-plan.pdf`, "Founder Growth Plan")}.</p>`,
    example: "My three-year picture sits inside a bigger one: 10,000 founders across Africa running their businesses on these five systems. Every three-year step should move me closer to that.",
  },
  {
    subject: "Day 5: your best customer, in one sentence",
    body: `<p>My first customers were schools and churches. I knew exactly who needed to reach many people quickly, and that clarity made every conversation easier.</p>
<p><strong>Today's task:</strong> describe your best customer in one sentence: who they are, what they need, and why they pay you.</p>
<p>The ${link(`${DL}/ideal-customer-one-pager.pdf`, "Ideal Customer One-Pager")} will help if one sentence feels hard.</p>`,
    example: "In my first business, my best customers were schools and churches that needed to reach a lot of people quickly. Once I knew that, I knew exactly where to go and what to say.",
  },
  {
    subject: "Day 6: where did your last ten customers come from?",
    body: `<p>Most founders guess where their customers come from. Today you look.</p>
<p><strong>Today's task:</strong> list your last ten customers. Next to each, write how they found you: a referral, a post, a walk-in, an old client, an advert.</p>
<p>Use the ${link(`${DL}/repeat-and-referral-check.pdf`, "Repeat and Referral Check")}. Your top source is where your next customers are most likely to come from.</p>`,
    example: "When I traced where my fleet business came from, it went back to one person I met through my bank SMS work. He asked if I could do fleet management for 30 trucks. That project never happened, but that one introduction started the whole fleet side of my business.",
  },
  {
    subject: "Day 7: ask two people one question today",
    body: `<p>Today is an action day.</p>
<p>Happy customers are often willing to recommend you. Most are simply never asked.</p>
<p><strong>Today's task:</strong> contact two happy customers and ask one question: "Do you know one person who could use what we do?"</p>
<p>That's it. Two messages. Tell me what they said.</p>`,
    example: "I said yes to that 30-truck question before I knew how to do it, then went and learned. It reminds me that people you have served well often know who else needs you. Most of them are just waiting to be asked.",
  },
  {
    subject: "Day 8: what you really keep from each sale",
    body: `<p>In my first business, the margin got thinner and thinner until more sales could not save it. Busy is not the same as profitable.</p>
<p><strong>Today's task:</strong> take your best-selling product or service. Write the price, then every cost of delivering it. What is left is your real margin.</p>
<p>The ${link(`${DL}/cash-and-margin-check.pdf`, "Cash and Margin Check")} walks you through it.</p>`,
    example: "Later in the bulk SMS years we did work for banks, sending their alerts and reminders. It looked like big business, but the margin on each message was thin. We needed huge volume just to stand still. That is when I learned to check what I keep, not what I sell.",
  },
  {
    subject: "Day 9: your next 30 days of cash",
    body: `<p>On our first big contract we had to fund the work before we could invoice it. On paper it was a great job. In the bank account it was a long held breath.</p>
<p><strong>Today's task:</strong> write down the money you expect in and the money you expect out over the next 30 days, using the second page of the ${link(`${DL}/cash-and-margin-check.pdf`, "Cash and Margin Check")}.</p>
<p>If there is a gap, better to see it today than on the day it arrives.</p>`,
    example: "On our first big fleet contract, we had to buy the equipment and do the installations before we could invoice. On paper it was a great job. For weeks, the bank account told a different story.",
  },
  {
    subject: "Day 10: one money fix for this month",
    body: `<p>You now know your margin and your next 30 days of cash.</p>
<p><strong>Today's task:</strong> choose one thing to improve this month. A price you have not reviewed in a while, a cost you can cut, or a payment term you can tighten, like asking for a deposit before work starts.</p>
<p>One fix, written down, with a date to do it.</p>`,
    example: "My biggest money fix took years to see. I was chasing volume in bulk SMS, a business where the margin kept shrinking. Moving into fleet management changed everything. Yours today can be much smaller: one price, one cost or one payment term.",
  },
  {
    subject: "Day 11: write it down once",
    body: `<p>Anything you explain twice should be written down once.</p>
<p><strong>Today's task:</strong> go back to your Day 2 list. Pick one task someone else could do, and write the steps, in order, so a new person could follow them.</p>
<p>Use the ${link(`${DL}/sop-template.pdf`, "SOP template")}. Keep it short. A one-page SOP that gets used beats a perfect one that doesn't.</p>`,
    example: "Today every report in my company has a written procedure. It started with one, written the way you are writing yours today.",
  },
  {
    subject: "Day 12: hand it over today",
    body: `<p>Yesterday you wrote down the steps for one task you do that someone else could do.</p>
<p>Today, hand it over.</p>
<p>Years ago I promoted someone without training them first. The next day they took the team's side against a client. It was my fault, not theirs. If you don't train them, you can't blame them.</p>
<p><strong>So today:</strong></p>
<ol><li>Give the task and your written steps to one person.</li><li>Walk them through it once.</li><li>Agree a date this week to check how it went.</li></ol>
<p>That is it. One task, handed over properly.</p>
<p>Post DONE in the group, or reply to this email, and tell me which task you handed over.</p>`,
    ownReply: true,
  },
  {
    subject: "Day 13: 15 minutes a week that keeps everyone moving",
    body: `<p>A team that only meets when there is a problem is always catching up.</p>
<p><strong>Today's task:</strong> put a 15-minute weekly check-in with your team in the calendar. Three questions: what got done, what is stuck, what is next.</p>
<p>The ${link(`${DL}/weekly-rhythm-kit.pdf`, "Weekly Rhythm Kit")} has the agenda ready to use.</p>`,
    example: "In my company we run a 15-minute daily huddle and a 30-minute meeting on Fridays. Those two meetings replaced a lot of phone calls to me.",
  },
  {
    subject: "Day 14: your score now, and what to fix first",
    body: `<p>You made it to Day 14. Well done.</p>
<p><strong>Today's task:</strong> retake the ${link(DIAGNOSTIC, "Founder Diagnostic")} and compare it with your Day 1 score. Then write one page: the system to fix first, what you handed over this fortnight, and what you will do next.</p>
<p>If you would like to go through your plan with me one to one, you can book a ${link(CLARITY, "CLARITY call")}.</p>
{{RESET}}<p><strong>If you want to go further:</strong> ${link(BEYOND, "Beyond You")} is three live evenings, 11 to 13 March, where we build the full systems so the business can grow beyond you. Registration opens on 15 February and you will hear first.</p>
<p>{{WRAP}}eply to this email and tell me one thing that changed in the last 14 days. I read every reply.</p>`,
    example: "Over time I handed admin and invoicing, and then a major client account, to supervisors. Now I step in only when something is escalated. It happened one handover at a time, like the one you did this week.",
    ownReply: true,
  },
];

function meta(t: { metadata?: unknown }): Record<string, unknown> {
  let m = t.metadata as Record<string, unknown> | string | null | undefined;
  if (typeof m === "string") {
    try { m = JSON.parse(m); } catch { m = null; }
  }
  return m && typeof m === "object" ? m : {};
}

async function digest(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Day 1 morning (ms) for a payment, matching challengeDayOne in src/lib/challenge.ts. */
function dayOne(paidAt: number): number {
  if (paidAt < START - 60 * 60 * 1000) return START;
  const lagos = new Date(paidAt + 60 * 60 * 1000);
  return Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth(), lagos.getUTCDate() + 1, 5, 0, 0);
}

/** Live-call reminders, sent at 6am on the day to every member who has joined by then. */
const CALLS = [
  { date: "2027-01-10", name: "Kick-off", time: "7pm to 7:45pm", what: "We will walk through how the 14 days work and get you ready for Day 1 tomorrow." },
  { date: "2027-01-18", name: "Midpoint Q&A", time: "7pm to 7:30pm", what: "Bring any task you got stuck on. We will work through questions together." },
  { date: "2027-01-24", name: "Wrap-up", time: "7pm to 7:45pm", what: "Bring your one-page plan. We will go through what to fix first and what comes next." },
];
const lagosDate = (ms: number) => new Date(ms + 60 * 60 * 1000).toISOString().slice(0, 10);

type Member = { email: string; name: string; dayOne: number; paidAt: number };

async function members(): Promise<Member[]> {
  const byEmail = new Map<string, Member>();
  for (let page = 1; page <= 50; page++) {
    const res = await fetch(
      `https://api.paystack.co/transaction?status=success&perPage=100&page=${page}&from=2026-12-20T00:00:00.000Z`,
      { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } }
    );
    if (!res.ok) throw new Error(`Paystack ${res.status}`);
    const body = await res.json();
    const rows: Array<{ metadata?: unknown; paid_at?: string; customer?: { email?: string } }> = body.data || [];
    for (const r of rows) {
      const m = meta(r);
      const email = r.customer?.email?.trim().toLowerCase();
      if (m.productId !== PRODUCT_ID || !email) continue;
      const paidAt = Date.parse(r.paid_at || "") || Date.now();
      const d1 = dayOne(paidAt);
      const prev = byEmail.get(email);
      if (!prev || d1 < prev.dayOne) byEmail.set(email, { email, name: String(m.name || ""), dayOne: d1, paidAt });
    }
    if (page >= (body.meta?.pageCount ?? 1) || rows.length === 0) break;
  }
  return [...byEmail.values()];
}

export default async () => {
  const now = Date.now();
  const from = `Shina Salako <${process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`;
  const replyTo = process.env.RESEND_REPLY_TO || "hello@shinasalako.com";
  const sent: string[] = [];
  const queue: Array<{ label: string; email: Record<string, unknown> }> = [];
  try {
    const all = (await members()).filter((m) => m.paidAt <= now);
    const call = CALLS.find((c) => c.date === lagosDate(now));
    if (call) {
      for (const m of all) {
        const first = esc(m.name.trim().split(/\s+/)[0] || "there");
        const join = `<p>I will post the Zoom link in the ${link(WHATSAPP_GROUP_URL, "members' WhatsApp group")} this afternoon. If you have not joined the group yet, join now so you don't miss it.</p>`;
        const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;max-width:600px">
<p>Hi ${first},</p><p>Our ${call.name.toLowerCase()} call is tonight, ${call.time} Lagos time, on Zoom.</p><p>${call.what}</p>${join}
<p>Have your ${link(WORKBOOK, "workbook")} with you. See you tonight.</p><p>Shina</p></div>`;
        queue.push({ label: `${m.email} ${call.name}`, email: { from, to: [m.email], reply_to: replyTo, subject: `Tonight at 7pm: challenge ${call.name} call`, html } });
      }
    }
    for (const m of all) {
      // Day number for this morning: the run is at 6am Lagos, so allow a few hours either side.
      const day = Math.floor((now - m.dayOne + 3 * 60 * 60 * 1000) / DAY) + 1;
      if (day < 1 || day > DAYS.length) continue;
      const e = DAYS[day - 1];
      const first = esc(m.name.trim().split(/\s+/)[0] || "there");
      const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;max-width:600px">
<p>Hi ${first},</p>${e.body.replace("{{RESET}}", lagosDate(now) < "2027-01-30" ? `<p><strong>If you are in Lagos:</strong> come to ${link(`${SITE}/entrepreneur-os/reset`, "Reset 3.0")} on Saturday 30 January, 9am to 3pm. We put your dream to the test and launch The Entrepreneur Operating System. Tickets are &#8358;50,000.</p>` : "").replace("{{WRAP}}", call?.name === "Wrap-up" ? "Bring your one-page plan to the wrap-up call tonight at 7pm. Then r" : "R")}${e.example ? `<p><strong>My example:</strong> ${e.example}</p>` : ""}<p>Your workbook page for today: ${link(WORKBOOK, `Day ${day}`)}.</p>${e.ownReply ? "" : done}<p>Shina</p>
<p style="color:#888;font-size:12px">You're getting this because you joined the 14-Day Founder Systems Challenge on shinasalako.com. Day ${day} of 14.</p></div>`;
      queue.push({ label: `${m.email} day ${day}`, email: { from, to: [m.email], reply_to: replyTo, subject: e.subject, html } });
    }
    // Send in batches of up to 100 (one API request each), so a large cohort finishes well inside
    // Netlify's 30-second limit and stays under Resend's per-second rate limit.
    const today = lagosDate(now);
    for (let i = 0; i < queue.length; i += 100) {
      const chunk = queue.slice(i, i + 100);
      const key = `challenge-${today}-${i / 100}-${chunk.length}-${await digest(chunk.map((q) => q.label).join("|"))}`;
      let res: Response | null = null;
      for (let attempt = 0; attempt < 3; attempt++) {
        res = await fetch("https://api.resend.com/emails/batch", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
            // Same batch, same key: a manual re-run the same day does not send twice.
            "Idempotency-Key": key,
          },
          body: JSON.stringify(chunk.map((q) => q.email)),
        });
        if (res.status !== 429 && res.status < 500) break;
        await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
      }
      if (res?.ok) sent.push(...chunk.map((q) => q.label));
      else console.error("Challenge batch failed:", res?.status, await res?.text(), chunk.map((q) => q.label));
    }
  } catch (err) {
    console.error("Founder challenge run failed:", err);
  }
  console.log(`Founder challenge: sent ${sent.length}`, sent);
  return new Response("ok");
};

// Every day 05:00 UTC = 6am Lagos.
export const config = { schedule: "0 5 * * *" };
