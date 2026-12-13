/**
 * 1:1 Founder Coaching application.
 * Scored questions: each option has points. A "decline" option routes the applicant to a warm exit
 * before they write anything long. The total and band go to Shina in the notification email only.
 * Bands: 12 to 15 = book the call, 8 to 11 = talk first or point to Beyond You, under 8 = decline warmly.
 */

export type ScoredOption = { label: string; points: number; decline?: "stage" | "budget" };
export type ScoredQuestion = { id: string; label: string; options: ScoredOption[] };

export const COACHING_PRICE_LINE =
  "Coaching is ₦750,000, paid in full or in two payments of ₦400,000. Which is closest to where you are?";

export const coachingQuestions: ScoredQuestion[] = [
  {
    id: "stage",
    label: "Where is your business today?",
    options: [
      { label: "Still an idea, not selling yet", points: 0, decline: "stage" },
      { label: "Selling, but it's just me", points: 1 },
      { label: "Customers and a small team (2 to 10 people)", points: 3 },
      { label: "An established team of more than 10", points: 2 },
    ],
  },
  {
    id: "bottleneck",
    label: "How much of the business still runs through you?",
    options: [
      { label: "Almost everything. Every call, payment and complaint comes to me", points: 3 },
      { label: "A lot, but some things run without me", points: 2 },
      { label: "Very little. The team runs most of it", points: 1 },
    ],
  },
  {
    id: "investment",
    label: COACHING_PRICE_LINE,
    options: [
      { label: "I'm ready to pay in full", points: 3 },
      { label: "I'm ready with two payments", points: 3 },
      { label: "I need a little time to plan for it", points: 1 },
      { label: "It isn't possible for me right now", points: 0, decline: "budget" },
    ],
  },
  {
    id: "timeline",
    label: "When do you want to start?",
    options: [
      { label: "Within the next month", points: 3 },
      { label: "In one to three months", points: 2 },
      { label: "I'm still exploring", points: 1 },
    ],
  },
  {
    id: "commitment",
    label: "Coaching works when you do the work between sessions. Which sounds most like you?",
    options: [
      { label: "I'll set aside time each week to put things in place", points: 3 },
      { label: "I'll do what I can around everything else", points: 1 },
      { label: "I'd like someone to fix it for me", points: 0 },
    ],
  },
];

export const weakestSystemOptions = [
  "Founder OS",
  "Market OS",
  "Model OS",
  "Management OS",
  "Momentum OS",
  "I haven't taken the Founder Diagnostic yet",
];

export function scoreBand(score: number): string {
  if (score >= 12) return "Strong fit: book the call";
  if (score >= 8) return "Possible fit: talk first, or point to Beyond You";
  return "Not ready: decline warmly";
}
