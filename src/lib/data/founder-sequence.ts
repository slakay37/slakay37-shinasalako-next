/**
 * The five-day follow-up the diagnostic result email promises:
 * one short email per operating system, starting with the founder's weakest.
 * Copy is in Shina's voice. Keep it plain: no hype words.
 */

export interface SequenceEmail {
  subject: string;
  body: string; // HTML paragraphs; {{name}} is replaced with the escaped first name
}

export const SYSTEM_ORDER = ["The Builder", "The Map", "The Engine", "The Skeleton", "The Loop"] as const;

export const founderSequence: Record<string, SequenceEmail> = {
  "The Builder": {
    subject: "Founder OS: the business can't grow beyond you",
    body: `
      <p>Hi {{name}},</p>
      <p>When I started my first business in 2009, I was everything. The accountant, the marketer, the one who drove the engineers to every installation. It worked, until the bigger clients came and I realised I couldn't divide myself.</p>
      <p>That is the Founder Operating System, The Builder. Before you build the business, you build the founder. When you stop growing, the business stops with you.</p>
      <p><strong>One thing to do this week:</strong> block one uninterrupted hour and write down the decision you have been avoiding that the business is paying for every day. Just name it. You don't have to solve it yet.</p>
    `,
  },
  "The Map": {
    subject: "Market OS: describe your customer in one sentence",
    body: `
      <p>Hi {{name}},</p>
      <p>My first customers came from the back pages of newspapers. I went school to school, church to church. It worked because I knew exactly who needed to reach a lot of people quickly.</p>
      <p>That is the Market Operating System, The Map. A business exists because a customer has a problem. When the Map is blurry, everything you build on it costs more.</p>
      <p><strong>One thing to do this week:</strong> finish this sentence. "I help ___ who struggle with ___ to get ___." If it takes more than one sentence, that is your work for the week.</p>
    `,
  },
  "The Engine": {
    subject: "Model OS: cash flow is the oxygen of your business",
    body: `
      <p>Hi {{name}},</p>
      <p>On our first big contract, we had to fund the work before we could invoice it. On paper it was a great job. In the bank account, it was a long breath held. And in my first business, the margin kept getting thinner until more volume couldn't save it.</p>
      <p>That is the Model Operating System, The Engine: how you make money, price, and keep cash moving.</p>
      <p><strong>One thing to do this week:</strong> write your business model on one page. Who pays, for what, how much, how often. Then ask: if I designed this from scratch today, what would I change?</p>
    `,
  },
  "The Skeleton": {
    subject: "Management OS: anything you do twice should be a system",
    body: `
      <p>Hi {{name}},</p>
      <p>I used to approve every leave request in my company. Now the team leads approve them and I'm only copied. That happened one system at a time: a 15-minute daily huddle, a 30-minute Friday meeting, a written procedure for every report.</p>
      <p>That is the Management Operating System, The Skeleton. It is what lets the business grow past you without breaking.</p>
      <p><strong>One thing to do this week:</strong> write down everything you do for one week. For each task, ask four questions. Can it be improved? Outsourced? Delegated? Deleted?</p>
    `,
  },
  "The Loop": {
    subject: "Momentum OS: stop starting every month from zero",
    body: `
      <p>Hi {{name}},</p>
      <p>A good business must be visible, trusted, chosen and remembered. When customers buy once and disappear, every month starts from zero.</p>
      <p>That is the Momentum Operating System, The Loop: the habits that turn one sale into repeat business and referrals.</p>
      <p><strong>One thing to do this week:</strong> list your last ten customers. Next to each, write whether they bought again, whether they referred anyone, and whether you would know if they stopped. Then pick one habit to fix the pattern, like a 30-day check-in call.</p>
    `,
  },
};

export const sequenceFooter = `
  <p><strong>Want help choosing what to fix first?</strong> Book a <a href="https://shinasalako.com/entrepreneur-os/clarity">CLARITY call</a>: 45 minutes one-to-one (&#8358;25,000), and the fee counts towards Beyond You if you join within 14 days.</p>
  <p>Or read the full method in <a href="https://shinasalako.com/entrepreneur-os/book">The Entrepreneur Operating System</a>.</p>
  <p>Shina</p>
  <p style="font-size:12px;color:#5b6b7d;">You're getting this because you took the Founder Diagnostic on shinasalako.com. Reply STOP and you won't get the rest of this series.</p>
`;

/** Weakest system first, then the other four in book order. */
export function sequenceOrder(weakestOS: string): string[] {
  const rest = SYSTEM_ORDER.filter((s) => s !== weakestOS);
  return SYSTEM_ORDER.includes(weakestOS as (typeof SYSTEM_ORDER)[number]) ? [weakestOS, ...rest] : [...SYSTEM_ORDER];
}
