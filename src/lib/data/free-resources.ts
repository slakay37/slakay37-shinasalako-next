/**
 * Free founder resources (lead magnets) behind the Meta keywords.
 * Each one gets a page at /free/<slug> and is emailed by /api/free/<slug>.
 * To add one: drop the PDF in public/downloads, a page-1 image in
 * public/images/free, and add an entry here.
 */
export type FreeResource = {
  slug: string;
  keyword: string;
  name: string;
  system: string;
  headline: string;
  subheadline: string;
  button: string;
  pdf: string;
  image: string;
  pages: number;
  inside: string[];
  why: string;
};

export const freeResources: FreeResource[] = [
  {
    slug: "sop",
    keyword: "SOP",
    name: "The Four Questions Task Audit",
    system: "Management OS",
    headline: "Get it off your desk",
    subheadline: "The four questions for every task, plus a template for your first SOP.",
    button: "Send me the audit",
    pdf: "/downloads/four-questions-task-audit.pdf",
    image: "/images/free/sop.jpg",
    pages: 3,
    inside: [
      "A one-week log of everything you do, however small",
      "The four questions to ask of every task: improve, outsource, delegate or delete",
      "A shortlist of the three tasks to take off your desk first",
      "A fill-in template for your first standard operating procedure",
      "Four steps to hand the task over so it stays handed over",
    ],
    why: "Anything you do more than once should be a system. I used to approve every leave request, do the accounts and drive the engineers to installations. Writing it all down was the first step to handing it over.",
  },
  {
    slug: "cash",
    keyword: "CASH",
    name: "The Cash and Margin Check",
    system: "Model OS",
    headline: "Cash flow is the oxygen of your business",
    subheadline: "A one-sheet monthly check for your cash and your margins, in naira.",
    button: "Send me the check",
    pdf: "/downloads/cash-and-margin-check.pdf",
    image: "/images/free/cash.jpg",
    pages: 2,
    inside: [
      "A monthly cash check to fill in on the last Friday of every month",
      "Three warning signs that your cash is in trouble",
      "A margin table for every product or service you sell",
      "Three questions to ask before you take a big job",
    ],
    why: "On our first big contract, we had to fund the work before we could invoice it. In my first business, the margin kept getting thinner until volume couldn't save it. This check catches both problems early.",
  },
  {
    slug: "grow",
    keyword: "GROW",
    name: "The Founder Growth Plan",
    system: "Founder OS",
    headline: "Grow the founder first",
    subheadline: "A one-page, 90-day plan to raise your own lid, so your business has room to grow.",
    button: "Send me the plan",
    pdf: "/downloads/founder-growth-plan.pdf",
    image: "/images/free/grow.jpg",
    pages: 2,
    inside: [
      "A five-question check of where you are as a founder today",
      "Three growth moves for the next 90 days: read, learn from someone ahead of you, get into the right rooms",
      "A month-by-month plan with what \"done\" looks like",
      "One weekly habit to keep you growing",
      "Three questions for your 90-day review",
    ],
    why: "There was a season when I stopped growing, and my business stopped with me. Your business won't grow beyond your level of leadership. This plan helps you raise your own lid, one quarter at a time.",
  },
  {
    slug: "customer",
    keyword: "CUSTOMER",
    name: "The Ideal Customer One-Pager",
    system: "Market OS",
    headline: "Describe your customer in one sentence",
    subheadline: "Ten questions and one sentence that make every marketing decision easier.",
    button: "Send me the one-pager",
    pdf: "/downloads/ideal-customer-one-pager.pdf",
    image: "/images/free/customer.jpg",
    pages: 2,
    inside: [
      "A fill-in sentence: who you help, the problem and the result",
      "Ten questions about the customer you'd love ten more of",
      "A three-point check that your sentence is sharp enough",
      "Three ways to put it to work this week",
    ],
    why: "My first business worked because I knew exactly who needed it: schools, churches and anyone advertising in the back pages of the newspapers. When your customer is \"everybody\", every decision gets harder.",
  },
  {
    slug: "rhythm",
    keyword: "RHYTHM",
    name: "The Weekly Rhythm Kit",
    system: "Management OS",
    headline: "A team that moves without you",
    subheadline: "A 15-minute daily huddle, a 30-minute Friday meeting and a five-number scorecard.",
    button: "Send me the kit",
    pdf: "/downloads/weekly-rhythm-kit.pdf",
    image: "/images/free/rhythm.jpg",
    pages: 2,
    inside: [
      "The 15-minute daily huddle, step by step, with its three rules",
      "The 30-minute Friday meeting agenda",
      "A five-number weekly scorecard with owners and targets",
      "A nine-week plan to hand the meeting to a supervisor",
    ],
    why: "In my business, a 15-minute daily huddle and 30 minutes every Friday changed how the team works. I started the huddle, ran it for a while, then handed it to the supervisors. Now I just ask how it went.",
  },
  {
    slug: "loop",
    keyword: "LOOP",
    name: "The Repeat and Referral Check",
    system: "Momentum OS",
    headline: "Stop starting every month from zero",
    subheadline: "A one-page check that turns one sale into repeat business and referrals.",
    button: "Send me the check",
    pdf: "/downloads/repeat-and-referral-check.pdf",
    image: "/images/free/loop.jpg",
    pages: 2,
    inside: [
      "A ten-customer check: did they buy again, refer anyone, and would you know if they stopped?",
      "How to read the pattern in your answers",
      "Four simple habits that bring customers back",
      "A space to commit to one habit for the next 30 days",
    ],
    why: "A good business must be visible, trusted, chosen and remembered. When customers buy once and disappear, every month starts from zero.",
  },
  {
    slug: "lead",
    keyword: "LEAD",
    name: "Leadership in Practice: Free 10-Tool Sampler",
    system: "Founder OS",
    headline: "Lead your team so the business can grow beyond you",
    subheadline: "Ten one-page leadership tools from Leadership in Practice, one from each chapter, ready to use with your team this week.",
    button: "Send me the 10 tools",
    pdf: "/downloads/leadership-in-practice-sampler.pdf",
    image: "/images/free/lead.jpg",
    pages: 14,
    inside: [
      "Vision on a Page: show your team where the business is going",
      "Delegate with Clarity and Get Out of the Bottleneck",
      "The Role Scorecard and a meeting format that ends in agreements",
      "SBI Feedback and a plan for difficult conversations",
      "Train Before You Promote and the 5 Whys",
    ],
    why: "For years every decision in my business waited for my yes. I also once promoted a young man without training him first, and it went wrong the next day. These tools are what I wish I had used from the start.",
  },
];

export function getFreeResource(slug: string): FreeResource | undefined {
  return freeResources.find((r) => r.slug === slug);
}
