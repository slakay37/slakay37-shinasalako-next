/**
 * Beyond You: the 3-day cohort that puts The Entrepreneur Operating System into practice.
 * Update NEXT_COHORT when the dates are fixed. While dates is null the page says
 * "dates to be announced" and applications still open.
 */
export const BEYOND_YOU_PRICE = 150000;
export const CLARITY_CREDIT = 25000;

export const NEXT_COHORT: { dates: string | null; format: string | null; seats: number | null } = {
  dates: null, // e.g. "Thursday 19 to Saturday 21 February 2027"
  format: null, // e.g. "In person, Lagos" or "Live online"
  seats: null, // e.g. 20
};

export const beyondYouDays = [
  {
    label: "Day 1",
    title: "Founder OS and Market OS",
    desc: "Your role in the business, what only you should be doing, and a clear picture of the customer you serve best.",
  },
  {
    label: "Day 2",
    title: "Model OS and Management OS",
    desc: "How the business makes money and keeps cash flowing, and the processes and rhythm that let your team run the work.",
  },
  {
    label: "Day 3",
    title: "Momentum OS and your 90-day plan",
    desc: "How customers come back and refer others, then a written 90-day plan built around your weakest system.",
  },
];

export const beyondYouIncludes = [
  "Three full days on the five systems, each one taught and then worked on in the room",
  "Your own written processes to take back to the business, not generic notes",
  "The Founder Diagnostic at the start and the end, so you can see what changed",
  "A 30-day follow-up check-in to review progress and fix what's stuck",
];

export const beyondYouFor = [
  "You run a business that already has customers and at least a small team",
  "Every call, payment and complaint still comes to you",
  "You're ready to do the work in the room and put it in place afterwards",
];

export const beyondYouNotFor = [
  "You're still at the idea stage. Start with the book and Reset 3.0",
  "You want someone to run the business for you",
];
