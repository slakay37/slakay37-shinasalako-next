/**
 * Beyond You follow-up for Founder Diagnostic takers: one email about their weakest
 * system, sent six days after the diagnostic (after the five-day series), only while
 * Beyond You is selling (from 15 February to the day before the cohort starts).
 * {{name}} is replaced with the founder's escaped first name.
 */
export const FOLLOWUP_FROM = new Date("2027-02-15T09:00:00+01:00");
/** Latest send time: the morning before the first evening. */
export const FOLLOWUP_LATEST = new Date("2027-03-10T09:00:00+01:00");
export const FOLLOWUP_DELAY_DAYS = 6;

const close = `
  <p><strong>Beyond You</strong> is three live evenings online, Thursday 11 to Saturday 13 March, 7pm to 9pm Lagos time. I teach in short blocks, then you build, on your own business, and you leave with your systems written down and a 90-day plan built around your weakest system. We meet again on 15 April to see how it's going.</p>
  <p>It's &#8358;150,000. My promise: join the first evening and do the work. If by 9pm it isn't for you, email me before midnight and I'll refund your full fee.</p>
  <p><a href="https://shinasalako.com/entrepreneur-os/beyond-you">See the three evenings and reserve your place</a></p>
  <p>Shina</p>
  <p>P.S. If you have a manager or business partner, they can join you for &#8358;100,000. Building it together is how it sticks.</p>
`;

export const beyondYouFollowup: Record<string, { subject: string; body: string }> = {
  "The Builder": {
    subject: "Your diagnostic said Founder OS. Here's what that means this month.",
    body: `
      <p>Hi {{name}},</p>
      <p>A few days ago your Founder Diagnostic pointed to Founder OS as the system holding your business back.</p>
      <p>That usually looks like this: every approval, every difficult customer and every decision about money waits for you. You're not doing anything wrong. You've simply become the place where everything ends up.</p>
      <p>Stepping back from that isn't becoming less important. It's a promotion, from guarding the business to building it.</p>
      <p>On the first evening of Beyond You we start exactly there. You list what only you should be doing, and what you can hand over with clear limits, so you know who decides what and up to how much.</p>
      ${close}
    `,
  },
  "The Map": {
    subject: "Your diagnostic said Market OS. Here's what that means this month.",
    body: `
      <p>Hi {{name}},</p>
      <p>A few days ago your Founder Diagnostic pointed to Market OS as the system holding your business back.</p>
      <p>That usually looks like this: you'll serve anyone who can pay, every month starts from zero, and the marketing never quite lands because it's written for everybody.</p>
      <p>The fix isn't more marketing. It's knowing exactly which customer you serve best, in their own words, so every decision gets easier.</p>
      <p>On the first evening of Beyond You you build that picture of your best customer, with the Ideal Customer One-Pager, on your own business while we're live.</p>
      ${close}
    `,
  },
  "The Engine": {
    subject: "Your diagnostic said Model OS. Here's what that means this month.",
    body: `
      <p>Hi {{name}},</p>
      <p>A few days ago your Founder Diagnostic pointed to Model OS as the system holding your business back.</p>
      <p>That usually looks like this: you're busy, sales come in, and cash is still always tight. I know it well. I once held a price for our largest customer for eight years while our costs rose. It didn't look like a mistake. It looked like loyalty.</p>
      <p>On the second evening of Beyond You we look at how your business really makes money: your margins, your prices, and the price you may have held too long, with the Cash and Margin Check.</p>
      ${close}
    `,
  },
  "The Skeleton": {
    subject: "Your diagnostic said Management OS. Here's what that means this month.",
    body: `
      <p>Hi {{name}},</p>
      <p>A few days ago your Founder Diagnostic pointed to Management OS as the system holding your business back.</p>
      <p>That usually looks like this: your team keeps bringing the same questions back to you, mistakes repeat, and you can't take two days off without the phone ringing. Most founders blame the staff. Usually it's that nothing is written down.</p>
      <p>On the second evening of Beyond You you list the decisions that came to you in the last two weeks, name who makes them instead and up to what limit, and write your first processes with the SOP template. Written limits protect you too: there's a record to check instead of guesswork.</p>
      ${close}
    `,
  },
  "The Loop": {
    subject: "Your diagnostic said Momentum OS. Here's what that means this month.",
    body: `
      <p>Hi {{name}},</p>
      <p>A few days ago your Founder Diagnostic pointed to Momentum OS as the system holding your business back.</p>
      <p>That usually looks like this: customers buy once and disappear, referrals happen by luck, and you're always chasing the next new customer.</p>
      <p>On the third evening of Beyond You we work on why customers come back and bring others, with the Repeat and Referral Check, and then build your 90-day plan around it.</p>
      ${close}
    `,
  },
};

/** When to send the follow-up for a diagnostic taken now, or null if it falls outside the launch. */
export function followupSendAt(now = Date.now()): Date | null {
  const sendAt = Math.min(now + FOLLOWUP_DELAY_DAYS * 24 * 60 * 60 * 1000, FOLLOWUP_LATEST.getTime());
  if (sendAt < FOLLOWUP_FROM.getTime()) return null;
  if (sendAt < now + 60 * 60 * 1000) return null;
  return new Date(sendAt);
}
