/**
 * 14-Day Founder Systems Challenge: sends each member the day's email at 6am Lagos time.
 * Members are read from Paystack (metadata.productId "founder-challenge-2027-01"), so no database.
 * Day 1 is Monday 25 January 2027. Anyone who pays after that starts the next morning
 * (keep in step with src/lib/challenge.ts). Standalone on purpose: no imports from the Next.js app.
 */
const PRODUCT_ID = "founder-challenge-2027-01";
const START = Date.parse("2027-01-25T06:00:00+01:00");
const DAY = 24 * 60 * 60 * 1000;
const SITE = "https://shinasalako.com";
const DL = `${SITE}/downloads`;
const DIAGNOSTIC = `${SITE}/entrepreneur-os/diagnostic`;
const BEYOND = `${SITE}/entrepreneur-os/beyond-you`;
const CLARITY = `${SITE}/entrepreneur-os/clarity`;

type Email = { subject: string; body: string };

const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const done = `<p>Reply DONE when you finish.</p>`;

const DAYS: Email[] = [
  {
    subject: "Day 1: where is your business leaking?",
    body: `<p>Welcome to Day 1. For the next 14 mornings you will get one task, about 15 minutes each.</p>
<p>Every business runs on five systems: the founder, the market, the money model, the management and the momentum. When one is weak, the others pay for it. Today you find out which one is costing you most.</p>
<p><strong>Today's task:</strong> take the ${link(DIAGNOSTIC, "Founder Diagnostic")} and write down your score and your weakest system.</p>
<p>Keep that score somewhere safe. You will take it again on Day 14.</p>${done}`,
  },
  {
    subject: "Day 2: what did you do yesterday that someone else could have done?",
    body: `<p>When I started in 2009 I was everything in my business. It felt like commitment. Really, it was a ceiling.</p>
<p><strong>Today's task:</strong> list everything you did yesterday. Next to each item, write one of two things: "only I can do this" or "someone else could".</p>
<p>Be honest. Most founders are surprised by the second list.</p>${done}`,
  },
  {
    subject: "Day 3: the three decisions everyone waits for you to make",
    body: `<p>There was a time my staff could not send a simple email without my yes. I was on a trip abroad and still approving configurations from my phone.</p>
<p><strong>Today's task:</strong> write down the three decisions your team waits for you to make most often.</p>
<p>Don't fix them yet. Just name them. Naming the bottleneck is the first step to removing it.</p>${done}`,
  },
  {
    subject: "Day 4: three sentences about the business you are building",
    body: `<p>Systems only make sense when you know what they are for.</p>
<p><strong>Today's task:</strong> write three sentences about your business three years from now. What does it do, who does it serve, and what is your role in it?</p>
<p>If you want more room, use the ${link(`${DL}/founder-growth-plan.pdf`, "Founder Growth Plan")}.</p>${done}`,
  },
  {
    subject: "Day 5: your best customer, in one sentence",
    body: `<p>My first customers were schools and churches. I knew exactly who needed to reach many people quickly, and that clarity made every conversation easier.</p>
<p><strong>Today's task:</strong> describe your best customer in one sentence: who they are, what they need, and why they pay you.</p>
<p>The ${link(`${DL}/ideal-customer-one-pager.pdf`, "Ideal Customer One-Pager")} will help if one sentence feels hard.</p>${done}`,
  },
  {
    subject: "Day 6: where did your last ten customers come from?",
    body: `<p>Most founders guess where their customers come from. Today you look.</p>
<p><strong>Today's task:</strong> list your last ten customers. Next to each, write how they found you: a referral, a post, a walk-in, an old client, an advert.</p>
<p>Use the ${link(`${DL}/repeat-and-referral-check.pdf`, "Repeat and Referral Check")}. Your top source is where your next customers are most likely to come from.</p>${done}`,
  },
  {
    subject: "Day 7: ask two people one question today",
    body: `<p>Today is an action day.</p>
<p>Happy customers are often willing to recommend you. Most are simply never asked.</p>
<p><strong>Today's task:</strong> contact two happy customers and ask one question: "Do you know one person who could use what we do?"</p>
<p>That's it. Two messages. Tell me what they said.</p>${done}`,
  },
  {
    subject: "Day 8: what you really keep from each sale",
    body: `<p>In my first business, the margin got thinner and thinner until more sales could not save it. Busy is not the same as profitable.</p>
<p><strong>Today's task:</strong> take your best-selling product or service. Write the price, then every cost of delivering it. What is left is your real margin.</p>
<p>The ${link(`${DL}/cash-and-margin-check.pdf`, "Cash and Margin Check")} walks you through it.</p>${done}`,
  },
  {
    subject: "Day 9: your next 30 days of cash",
    body: `<p>On our first big contract we had to fund the work before we could invoice it. On paper it was a great job. In the bank account it was a long held breath.</p>
<p><strong>Today's task:</strong> write down the money you expect in and the money you expect out over the next 30 days, using the second page of the ${link(`${DL}/cash-and-margin-check.pdf`, "Cash and Margin Check")}.</p>
<p>If there is a gap, better to see it today than on the day it arrives.</p>${done}`,
  },
  {
    subject: "Day 10: one money fix for this month",
    body: `<p>You now know your margin and your next 30 days of cash.</p>
<p><strong>Today's task:</strong> choose one thing to improve this month. A price you have not reviewed in a while, a cost you can cut, or a payment term you can tighten, like asking for a deposit before work starts.</p>
<p>One fix, written down, with a date to do it.</p>${done}`,
  },
  {
    subject: "Day 11: write it down once",
    body: `<p>Anything you explain twice should be written down once.</p>
<p><strong>Today's task:</strong> go back to your Day 2 list. Pick one task someone else could do, and write the steps, in order, so a new person could follow them.</p>
<p>Use the ${link(`${DL}/sop-template.pdf`, "SOP template")}. Keep it short. A one-page SOP that gets used beats a perfect one that doesn't.</p>${done}`,
  },
  {
    subject: "Day 12: hand it over today",
    body: `<p>Yesterday you wrote down the steps for one task you do that someone else could do.</p>
<p>Today, hand it over.</p>
<p>Years ago I promoted someone without training them first. The next day they took the team's side against a client. It was my fault, not theirs. If you don't train them, you can't blame them.</p>
<p><strong>So today:</strong></p>
<ol><li>Give the task and your written steps to one person.</li><li>Walk them through it once.</li><li>Agree a date this week to check how it went.</li></ol>
<p>That is it. One task, handed over properly.</p>
<p>Reply DONE when you have handed it over, and tell me which task it was.</p>`,
  },
  {
    subject: "Day 13: 15 minutes a week that keeps everyone moving",
    body: `<p>A team that only meets when there is a problem is always catching up.</p>
<p><strong>Today's task:</strong> put a 15-minute weekly check-in with your team in the calendar. Three questions: what got done, what is stuck, what is next.</p>
<p>The ${link(`${DL}/weekly-rhythm-kit.pdf`, "Weekly Rhythm Kit")} has the agenda ready to use.</p>${done}`,
  },
  {
    subject: "Day 14: your score now, and what to fix first",
    body: `<p>You made it to Day 14. Well done.</p>
<p><strong>Today's task:</strong> retake the ${link(DIAGNOSTIC, "Founder Diagnostic")} and compare it with your Day 1 score. Then write one page: the system to fix first, what you handed over this fortnight, and what you will do next.</p>
<p><strong>Your bonus:</strong> your &#8358;5,000 still counts towards a ${link(CLARITY, "CLARITY call")} with me until 28 February. Book with the same email and it costs &#8358;20,000. We will go through your one-page plan together.</p>
<p><strong>If you want to go further:</strong> ${link(BEYOND, "Beyond You")} is three live evenings, 11 to 13 March, where we build the full systems so the business can grow beyond you. Registration opens on 15 February and you will hear first.</p>
<p>Reply DONE and tell me one thing that changed in the last 14 days. I read every reply.</p>`,
  },
];

function meta(t: { metadata?: unknown }): Record<string, unknown> {
  let m = t.metadata as Record<string, unknown> | string | null | undefined;
  if (typeof m === "string") {
    try { m = JSON.parse(m); } catch { m = null; }
  }
  return m && typeof m === "object" ? m : {};
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Day 1 morning (ms) for a payment, matching challengeDayOne in src/lib/challenge.ts. */
function dayOne(paidAt: number): number {
  if (paidAt < START - 60 * 60 * 1000) return START;
  const lagos = new Date(paidAt + 60 * 60 * 1000);
  return Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth(), lagos.getUTCDate() + 1, 5, 0, 0);
}

type Member = { email: string; name: string; dayOne: number };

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
      const d1 = dayOne(Date.parse(r.paid_at || "") || Date.now());
      const prev = byEmail.get(email);
      if (!prev || d1 < prev.dayOne) byEmail.set(email, { email, name: String(m.name || ""), dayOne: d1 });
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
  try {
    for (const m of await members()) {
      // Day number for this morning: the run is at 6am Lagos, so allow a few hours either side.
      const day = Math.floor((now - m.dayOne + 3 * 60 * 60 * 1000) / DAY) + 1;
      if (day < 1 || day > DAYS.length) continue;
      const e = DAYS[day - 1];
      const first = esc(m.name.trim().split(/\s+/)[0] || "there");
      const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;max-width:600px">
<p>Hi ${first},</p>${e.body}<p>Shina</p>
<p style="color:#888;font-size:12px">You're getting this because you joined the 14-Day Founder Systems Challenge on shinasalako.com. Day ${day} of 14.</p></div>`;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
          // One send per member per day, even if the function is retried.
          "Idempotency-Key": `challenge-${m.email}-day${day}`,
        },
        body: JSON.stringify({ from, to: [m.email], replyTo, subject: e.subject, html }),
      });
      if (res.ok) sent.push(`${m.email} day ${day}`);
      else console.error("Challenge send failed:", m.email, day, res.status, await res.text());
    }
  } catch (err) {
    console.error("Founder challenge run failed:", err);
  }
  console.log(`Founder challenge: sent ${sent.length}`, sent);
  return new Response("ok");
};

// Every day 05:00 UTC = 6am Lagos.
export const config = { schedule: "0 5 * * *" };
