/**
 * The Entrepreneur OS half-day workshop. The page is hidden (next.config.ts redirects it)
 * until a date is set. To launch: fill in date, time and venue here, delete the workshop
 * redirect in next.config.ts, and add the link back to the nav and footer.
 * Preview while hidden: /entrepreneur-os/workshop?preview=1
 */
export const WORKSHOP = {
  date: null as string | null, // e.g. "Saturday 24 April 2027"
  time: null as string | null, // e.g. "9am to 2pm"
  venue: null as string | null, // e.g. "Venue name, Area, Lagos"
  bookingCloses: null as string | null, // e.g. "Friday 16 April"
  seats: 30,
  priceFull: 185000,
  priceInstalment: 97500,
};

export const workshopPains = [
  "You know which part of the business is leaking, but every week the fix gets pushed back.",
  "You have read the books and watched the videos. Nothing is written down for your own business yet.",
  "Your team waits on you, so you never get a clear half-day to think and plan.",
];

export const workshopBeforeAfter = {
  before: [
    "The problem lives in your head",
    "Every fix depends on you remembering it",
    "No clear first step for the next 90 days",
  ],
  after: [
    "The problem named, using your diagnostic result",
    "A written 90-day fix plan for the system leaking hardest",
    "The first three actions and who owns each one",
  ],
};

export const workshopIncludes = [
  "The Entrepreneur OS framework taught live by the author",
  "Your Founder Diagnostic result used as the starting point",
  "A room of up to 30 founders working on the same thing",
  "A written 90-day fix plan you take home",
];

export const workshopFaq = [
  {
    q: "Who is the workshop for?",
    a: "Founders who already run a business with customers and a small team, and want one clear plan for the part of the business that needs fixing first.",
  },
  {
    q: "Do I need to do anything before the day?",
    a: "Take the free Founder Diagnostic. It takes about 12 minutes, and we use your result as the starting point on the day.",
  },
  {
    q: "Can I pay in two parts?",
    a: "Yes. Pay in full, or in two instalments of ₦97,500.",
  },
  {
    q: "What if I can't come after paying?",
    a: "Full refund if you cancel 14 or more days before the workshop, 50% if you cancel 7 to 13 days before, and no refund within 7 days. You can pass your seat to someone else at any time.",
  },
  {
    q: "How do I pay?",
    a: "Online on this page through Paystack, by card, bank transfer or USSD.",
  },
];
