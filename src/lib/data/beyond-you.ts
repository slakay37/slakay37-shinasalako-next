/**
 * Beyond You: the three-evening cohort that puts The Entrepreneur Operating System into practice.
 * Update NEXT_COHORT (and the product in lib/registry.ts) for each new cohort.
 * Founders pay on the page; a recent CLARITY call is credited automatically.
 */
export const BEYOND_YOU_PRICE = 150000;
export const CLARITY_CREDIT = 25000;

export const NEXT_COHORT: { dates: string | null; format: string | null; seats: number | null } = {
  dates: "Thursday 11 to Saturday 13 March 2027",
  format: "Live online, 7pm to 9pm each evening (Lagos time)",
  seats: null, // null = no cap
};

export const beyondYouDays = [
  {
    label: "Evening 1",
    title: "Founder OS and Market OS",
    desc: "Your role in the business, what only you should be doing, and a clear picture of the customer you serve best.",
  },
  {
    label: "Evening 2",
    title: "Model OS and Management OS",
    desc: "How the business makes money and keeps cash flowing, and the processes and rhythm that let your team run the work.",
  },
  {
    label: "Evening 3",
    title: "Momentum OS and your 90-day plan",
    desc: "How customers come back and refer others, then a written 90-day plan built around your weakest system.",
  },
];

export const beyondYouIncludes = [
  "Three live evening sessions on the five systems, each one taught and then worked on together",
  "Your own written processes to take back to the business, not generic notes",
  "The Founder Diagnostic at the start and the end, so you can see what changed",
  "A 30-day follow-up check-in to review progress and fix what's stuck",
];

export const beyondYouBonuses = [
  { name: "The book, digital edition", desc: "The Entrepreneur Operating System eBook, sent the moment you join.", worry: "So you're not behind if you haven't read it" },
  { name: "Your diagnostic, read by Shina", desc: "A short written note on your Founder Diagnostic result before the first evening.", worry: "So we start from your business, not a generic one" },
  { name: "The Founder Toolkit", desc: "All six worksheets and the SOP template in one pack.", worry: "So the work doesn't fade by Monday" },
  { name: "Replays for 14 days", desc: "Each evening is recorded.", worry: "In case a client call takes an evening from you" },
];

export const FIRST_EVENING_PROMISE =
  "Join the first evening on Thursday 11 March and do the work we set. If by 9pm you feel Beyond You isn't for you, email me before midnight and I'll refund your full fee. No argument.";

export const beyondYouFor = [
  "You run a business that already has customers and at least a small team",
  "Every call, payment and complaint still comes to you",
  "You're ready to do the work live online and put it in place afterwards",
];

export const beyondYouNotFor = [
  "You're still at the idea stage. Start with the book and Reset 3.0",
  "You want someone to run the business for you",
];

export const beyondYouLeader = [
  "Author of The Entrepreneur Operating System",
  "John Maxwell Leadership Team certified coach",
  "Building SALCOMMS since 2009",
  "Host of the RESET Conference",
];

export const beyondYouOutcomes = [
  "Your Founder Diagnostic score, so you know which of the five systems is holding you back",
  "The decisions only you should make, written down and separated from the ones your team can take",
  "A clear picture of the customer you serve best",
  "Written processes for the work your team keeps bringing back to you",
  "A written 90-day plan built around your weakest system",
];

export const beyondYouFaq = [
  {
    q: "What if I miss an evening?",
    a: "Each evening is recorded, and the replay stays open for 14 days. Catch up before the next evening and you won't fall behind.",
  },
  {
    q: "Do I need to have read the book?",
    a: "No. The eBook is sent the moment you join. Reading it first helps, but each evening teaches what you need.",
  },
  {
    q: "What do I need on the evening?",
    a: "A laptop is best, a phone works. Find a quiet place from 7pm to 9pm. You'll get a workbook you can type straight into or print.",
  },
  {
    q: "Is it just a lecture?",
    a: "No. I teach in short blocks, then you build, in the workbook, on your own business. Most of the time is spent doing the work.",
  },
  {
    q: "What happens after the three evenings?",
    a: "We meet again online on Thursday 15 April, 7pm to 8pm, to review your 90-day plan and fix what's stuck.",
  },
  {
    q: "Can my manager or business partner join?",
    a: "Yes. Once your place is booked, up to two people from your business can join you at ₦100,000 each. Building the systems together is how they stick. They book further down this page with your email.",
  },
  {
    q: "What if it isn't for me?",
    a: "Join the first evening and do the work. If by 9pm it isn't for you, email me before midnight and I'll refund your full fee.",
  },
];
