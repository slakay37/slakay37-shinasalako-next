// The Launch Readiness Test ("Ready to Launch?"): original content by Shina Salako,
// built on the five systems of The Entrepreneur Operating System.
// Same questions, weights and rules as the downloadable spreadsheet.

export type LaunchSystem = { id: string; name: string; description: string; weight: number };
export type LaunchItem = {
  system: string;
  name: string;
  question: string;
  mustHave: boolean;
  /** What a score of 1, 3 and 5 looks like. */
  guide: [string, string, string];
  checks: string[];
};
export type LaunchBand = { min: number; max: number; name: string; advice: string; color: string };

export const launchSystems: LaunchSystem[] = [
  {
    "id": "Founder OS",
    "name": "You",
    "description": "Before the business can stand, the founder has to be ready: your reasons, your time, your skills and your personal runway.",
    "weight": 0.2
  },
  {
    "id": "Market OS",
    "name": "Your customers",
    "description": "A business starts when a real person with a real problem pays you. This system tests whether that person exists and wants what you have.",
    "weight": 0.25
  },
  {
    "id": "Model OS",
    "name": "Your money",
    "description": "This system tests whether the numbers work: what you sell, what it costs, what you charge and how long your money lasts.",
    "weight": 0.25
  },
  {
    "id": "Management OS",
    "name": "Your setup",
    "description": "This system tests the structure under the business: registration, licences, people, suppliers and simple records.",
    "weight": 0.15
  },
  {
    "id": "Momentum OS",
    "name": "Your plan",
    "description": "This system tests whether you have a rhythm to launch and keep going: a plan, a small test, numbers to watch and someone to answer to.",
    "weight": 0.15
  }
];

export const launchItems: LaunchItem[] = [
  {
    "system": "Founder OS",
    "name": "Your why",
    "question": "Do you know why you are starting this business, and why now?",
    "mustHave": false,
    "guide": [
      "You are starting because someone else did, or because you need money fast. You cannot say why this business, why you, why now.",
      "You have a reason, but it is mostly about income. You have not written it down or tested it against the hard days.",
      "You can say in two sentences why this business, why you and why now. It still makes sense on a bad day."
    ],
    "checks": [
      "Write your why in two sentences and read it aloud",
      "Name the problem you want to solve, not just the money you want to make",
      "Decide what you are willing to give up for the next two years"
    ]
  },
  {
    "system": "Founder OS",
    "name": "Your time",
    "question": "Do you have enough time to give the business in its first year?",
    "mustHave": false,
    "guide": [
      "A few spare hours here and there, with no fixed time in your week.",
      "You have set a few hours each week, but they often get pushed aside.",
      "You have fixed, protected hours every week, and the people around you know about them."
    ],
    "checks": [
      "Block your business hours in your calendar for the next 12 weeks",
      "Tell your family or employer what you are doing and when",
      "List what you will stop doing to make room"
    ]
  },
  {
    "system": "Founder OS",
    "name": "Your skills",
    "question": "Can you do the core work of this business well, or do you have someone who can?",
    "mustHave": false,
    "guide": [
      "You have not done this kind of work before and have nobody who has.",
      "You have learned the basics through a course, apprenticeship or a few jobs, or you have a partner with some experience.",
      "You have done this work for paying customers, or a committed partner with real experience is on board."
    ],
    "checks": [
      "List the three skills the business cannot run without",
      "Mark which you have, which you will learn and which you will hire",
      "Find one experienced person in the industry to ask questions"
    ]
  },
  {
    "system": "Founder OS",
    "name": "Your personal runway",
    "question": "Can you cover your personal and family bills for six months without income from the business?",
    "mustHave": true,
    "guide": [
      "If the business earns nothing for two months, your household is in trouble.",
      "You can cover about three months, or a spouse or job covers part of the bills.",
      "You can cover six months or more of household bills without taking money from the business."
    ],
    "checks": [
      "Add up your household costs for one month",
      "Work out how many months your savings or other income cover",
      "Agree with your family how long you will give the business before reviewing"
    ]
  },
  {
    "system": "Founder OS",
    "name": "Your support",
    "question": "Do you have people around you who will encourage you and tell you the truth?",
    "mustHave": false,
    "guide": [
      "You are doing this alone and have not told anyone close to you.",
      "Your family knows and is mostly supportive, but you have nobody who has built a business to advise you.",
      "Your family is behind you, and you have at least one mentor or experienced founder you can call."
    ],
    "checks": [
      "Have an honest talk at home about the risks and the plan",
      "Name one mentor or experienced founder and ask for a monthly call",
      "Join one group of founders who meet regularly"
    ]
  },
  {
    "system": "Market OS",
    "name": "Your first customer",
    "question": "Can you describe exactly who your first customers are?",
    "mustHave": false,
    "guide": [
      "Your answer is 'everybody' or 'anyone who needs it'.",
      "You know the general group, for example 'small restaurants in Lagos', but not the exact person who decides and pays.",
      "You can describe the exact person: their role, where they are, what they earn or spend, and how they buy today."
    ],
    "checks": [
      "Write a one-paragraph description of your first customer",
      "Name five real people or businesses who fit it",
      "Find out who decides and who pays in each case"
    ]
  },
  {
    "system": "Market OS",
    "name": "A real problem",
    "question": "Do your customers have a problem they are already trying to solve, and spending money or time on?",
    "mustHave": true,
    "guide": [
      "You believe people need this, but nobody has told you they have the problem.",
      "A few people agreed it is a problem when you asked, but you have not seen them spend money or time on it.",
      "Customers already spend money or time on this problem today, and they told you so without being prompted."
    ],
    "checks": [
      "Talk to at least ten possible customers about the problem, not your product",
      "Ask what they do about it today and what it costs them",
      "Write down their exact words"
    ]
  },
  {
    "system": "Market OS",
    "name": "Proof they will pay",
    "question": "Has anyone paid you, or committed to pay, for what you plan to sell?",
    "mustHave": true,
    "guide": [
      "Nobody has paid or committed. You only have encouragement from friends.",
      "A few people have pre-ordered, paid a deposit or bought a trial version.",
      "Paying customers outside your family and friends have bought, and some have come back or referred others."
    ],
    "checks": [
      "Offer a pre-order, deposit or paid pilot to five people",
      "Count only money or signed commitments, not likes or compliments",
      "Record who paid, how much and why"
    ]
  },
  {
    "system": "Market OS",
    "name": "Your difference",
    "question": "Do you know what customers use today instead of you, and why they would switch?",
    "mustHave": false,
    "guide": [
      "You have not looked at competitors or you believe you have none.",
      "You know the main competitors, but your difference is mostly price or 'better service'.",
      "You know what customers use today, what annoys them about it and the one clear reason they would choose you."
    ],
    "checks": [
      "List three competitors or alternatives, including 'doing nothing'",
      "Ask customers what frustrates them about each",
      "Write your difference in one sentence a customer would repeat"
    ]
  },
  {
    "system": "Market OS",
    "name": "Your first ten customers",
    "question": "Do you have a clear plan to reach your first ten customers?",
    "mustHave": false,
    "guide": [
      "You plan to post online and hope people come.",
      "You know one or two channels to try, but you have no list of names or a weekly plan.",
      "You have a named list of prospects, the channels to reach them and a weekly target for conversations."
    ],
    "checks": [
      "Write a list of 30 people or businesses to approach",
      "Choose two channels and how often you will use them",
      "Set a weekly number of conversations and track it"
    ]
  },
  {
    "system": "Model OS",
    "name": "Your offer",
    "question": "Is your offer clear: what the customer gets, in what form and at what price?",
    "mustHave": false,
    "guide": [
      "You have an idea of the product but no defined package or price.",
      "You have a product and a price, but customers often ask what exactly is included.",
      "Your offer, price and what is included fit on one page, and customers understand it the first time."
    ],
    "checks": [
      "Write your offer on one page: what, for whom, how delivered, price",
      "Show it to three customers and ask them to explain it back",
      "Remove anything they do not care about"
    ]
  },
  {
    "system": "Model OS",
    "name": "Your margin",
    "question": "After the cost of each sale, does your price leave a healthy profit?",
    "mustHave": false,
    "guide": [
      "You have not worked out the cost of each sale, or you set your price by copying others.",
      "You know your main costs, but the margin is thin or you have not included your own time and delivery.",
      "You know the full cost of each sale, including delivery and your time, and the price leaves a margin you are comfortable with."
    ],
    "checks": [
      "List every cost that goes into one sale",
      "Work out profit per sale at your price",
      "Check the price again after a 20% rise in costs"
    ]
  },
  {
    "system": "Model OS",
    "name": "Your startup cost",
    "question": "Do you know how much it will cost to open and run until the first steady sales?",
    "mustHave": false,
    "guide": [
      "You have a rough figure in your head, not written down.",
      "You have a written budget for setup, but not for the months of running before sales are steady.",
      "You have a written budget for setup and at least six months of running costs, with a buffer for surprises."
    ],
    "checks": [
      "List setup costs: registration, equipment, stock, premises, website",
      "List monthly running costs for six months",
      "Add a 20% buffer for the things you did not plan for"
    ]
  },
  {
    "system": "Model OS",
    "name": "Your funding",
    "question": "How much of the money you need do you already have or have secured?",
    "mustHave": true,
    "guide": [
      "You have little or none of the money and no clear source.",
      "You have about half, or you are counting on a loan or investor who has not said yes.",
      "You have, or have secured in writing, all the money for setup and the first six months."
    ],
    "checks": [
      "Write down how much you have and where it comes from",
      "Decide between savings, family, a loan or investors, and the cost of each",
      "Plan how to start smaller if the money falls short"
    ]
  },
  {
    "system": "Model OS",
    "name": "Your cash plan",
    "question": "Do you know when the business will cover its own costs?",
    "mustHave": false,
    "guide": [
      "You have not thought about when the business will pay for itself.",
      "You have a guess, but no month-by-month cash plan.",
      "You have a simple month-by-month cash plan that shows when sales cover costs, and you will update it monthly."
    ],
    "checks": [
      "Make a simple 12-month cash plan: money in, money out, balance",
      "Mark the month you expect to break even",
      "Decide what you will cut if sales are slower than planned"
    ]
  },
  {
    "system": "Management OS",
    "name": "Your registration",
    "question": "Is the business registered and set up properly?",
    "mustHave": false,
    "guide": [
      "The business is not registered, and you have not checked what you need.",
      "You have started CAC registration or spoken to someone about it, but it is not complete.",
      "The business is registered with CAC, has its tax ID and a business bank account in its name."
    ],
    "checks": [
      "Decide between a business name and a limited company, with advice",
      "Complete CAC registration and get your tax ID",
      "Open a business bank account and keep personal money separate"
    ]
  },
  {
    "system": "Management OS",
    "name": "Your licences",
    "question": "Do you know the licences and permits your industry needs, and are they in place?",
    "mustHave": false,
    "guide": [
      "You have not checked what licences or permits apply to your business.",
      "You know what is needed and have started the applications.",
      "All licences and permits your industry needs are in place, or you have confirmed none are needed."
    ],
    "checks": [
      "Ask a lawyer or industry body which licences apply",
      "List each licence, the agency, the cost and the time it takes",
      "Do not sell regulated products before the licence is in hand"
    ]
  },
  {
    "system": "Management OS",
    "name": "Your team",
    "question": "Do you know who will do what in the first year?",
    "mustHave": false,
    "guide": [
      "You plan to do everything yourself and have not thought about help.",
      "You know the roles you will need, but nobody is lined up yet.",
      "Each key role has a named person, partner or contractor, and everyone knows what they are responsible for."
    ],
    "checks": [
      "List every task the business needs each week",
      "Mark who does each one: you, a partner, staff or a contractor",
      "Agree roles and pay in writing, even with family and friends"
    ]
  },
  {
    "system": "Management OS",
    "name": "Your suppliers and partners",
    "question": "Are the suppliers and partners you depend on lined up?",
    "mustHave": false,
    "guide": [
      "You have not spoken to suppliers or partners yet.",
      "You have one supplier for each key item, with prices agreed verbally.",
      "You have agreed prices and terms with your key suppliers, and a backup for the most important ones."
    ],
    "checks": [
      "List what you must buy or rely on from others",
      "Get two quotes for each key item",
      "Agree terms in writing and name a backup supplier"
    ]
  },
  {
    "system": "Management OS",
    "name": "Your records",
    "question": "Will you keep simple records of sales, costs and customers from day one?",
    "mustHave": false,
    "guide": [
      "You plan to sort out records later.",
      "You will use a notebook or phone notes, but have no set routine.",
      "You have a simple system for sales, costs, receipts and customer details, and a weekly time to update it."
    ],
    "checks": [
      "Choose one tool for records: a spreadsheet or a simple app",
      "Keep every receipt and invoice from the first day",
      "Set one hour each week to update your records"
    ]
  },
  {
    "system": "Momentum OS",
    "name": "Your 90-day plan",
    "question": "Do you have a written plan for the first 90 days?",
    "mustHave": false,
    "guide": [
      "You will figure it out as you go.",
      "You have a list of things to do, but no dates or order.",
      "You have a written 90-day plan with three clear goals, weekly actions and dates."
    ],
    "checks": [
      "Choose three goals for the first 90 days",
      "Break each goal into weekly actions",
      "Put the actions in your calendar"
    ]
  },
  {
    "system": "Momentum OS",
    "name": "Your small test",
    "question": "Will you test the business small before spending big?",
    "mustHave": true,
    "guide": [
      "You plan to spend most of your money at the start: a shop, stock or equipment, before any sales.",
      "You plan a soft launch, but you have not decided what result tells you to go ahead.",
      "You will run a small paid test first, with a clear result that tells you to grow, change or stop."
    ],
    "checks": [
      "Design the smallest version of the business you can sell this month",
      "Decide the result that means 'go ahead', for example 20 paying customers",
      "Delay big purchases until the test is done"
    ]
  },
  {
    "system": "Momentum OS",
    "name": "Your numbers",
    "question": "Do you know the few numbers you will check every week?",
    "mustHave": false,
    "guide": [
      "You will check your bank balance from time to time.",
      "You know some numbers matter, but have not chosen which or how often.",
      "You have chosen three to five weekly numbers, such as conversations, sales and cash, and where you will track them."
    ],
    "checks": [
      "Choose three to five numbers to track weekly",
      "Set a target for each",
      "Review them at the same time every week"
    ]
  },
  {
    "system": "Momentum OS",
    "name": "Your accountability",
    "question": "Is there someone you will report your progress to regularly?",
    "mustHave": false,
    "guide": [
      "Nobody will know if you fall behind.",
      "A friend asks about the business now and then.",
      "You have a mentor, coach or founder group you report to at a set time, every week or month."
    ],
    "checks": [
      "Choose one person or group to report to",
      "Agree a regular time and what you will share",
      "Bring your numbers and your next three actions each time"
    ]
  },
  {
    "system": "Momentum OS",
    "name": "Your plan B",
    "question": "Have you named the main risks and what you will do if they happen?",
    "mustHave": false,
    "guide": [
      "You have not thought about what could go wrong.",
      "You know the main risks, but have no plan for them.",
      "You have listed the top risks, how likely they are and what you will do about each, including when you would stop."
    ],
    "checks": [
      "List the five biggest things that could go wrong",
      "Write what you will do if each happens",
      "Decide in advance the point at which you would change course or stop"
    ]
  }
];

export const launchBands: LaunchBand[] = [
  {
    "min": 0,
    "max": 39,
    "name": "Not yet",
    "advice": "Fix the red items first, starting with any must-have. Then take the test again in 30 to 60 days.",
    "color": "#C62828"
  },
  {
    "min": 40,
    "max": 59,
    "name": "Getting there",
    "advice": "There is a real foundation, but important gaps remain. Turn your reds to amber before you spend big.",
    "color": "#EF6C00"
  },
  {
    "min": 60,
    "max": 79,
    "name": "Ready to test",
    "advice": "You are ready for a small, paid test. Launch small, learn fast and keep working on the amber items.",
    "color": "#7CB342"
  },
  {
    "min": 80,
    "max": 100,
    "name": "Ready to launch",
    "advice": "The key pieces are in place. Launch with a plan, keep checking your numbers and retest every 90 days.",
    "color": "#2E7D32"
  }
];

export const LAUNCH_KIT = {
  spreadsheet: "/downloads/launch-readiness-test-5e2a91.xlsx",
  guide: "/downloads/launch-readiness-scoring-guide-5e2a91.pdf",
  checklist: "/downloads/launch-readiness-checklist-5e2a91.pdf",
};

export type LaunchResult = {
  score: number;
  band: LaunchBand;
  systems: (LaunchSystem & { pct: number })[];
  mustRed: LaunchItem[];
  /** Red or amber items, worst first (must-haves and heavier systems first on ties). */
  gaps: (LaunchItem & { score: number })[];
  strengths: (LaunchItem & { score: number })[];
};

/** Score a full set of 25 answers (each 1 to 5). */
export function scoreLaunch(answers: number[]): LaunchResult {
  const weight = (id: string) => launchSystems.find((s) => s.id === id)?.weight ?? 0;
  const systems = launchSystems.map((s) => {
    const vals = launchItems.map((it, i) => (it.system === s.id ? answers[i] : null)).filter((v): v is number => v !== null);
    const raw = vals.reduce((a, b) => a + b, 0) / (5 * vals.length);
    return { ...s, pct: Math.round(raw * 100), raw };
  });
  const score = Math.round(systems.reduce((a, s) => a + s.raw * s.weight, 0) * 100);
  const scored = launchItems.map((it, i) => ({ ...it, score: answers[i] }));
  const mustRed = scored.filter((x) => x.mustHave && x.score <= 2);
  let band = launchBands.find((b) => score >= b.min && score <= b.max) ?? launchBands[0];
  if (mustRed.length) band = launchBands[0];
  const gaps = scored
    .filter((x) => x.score <= 3)
    .sort((a, b) => a.score - b.score || Number(b.mustHave) - Number(a.mustHave) || weight(b.system) - weight(a.system));
  const strengths = scored
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score || weight(b.system) - weight(a.system));
  return { score, band, systems: systems.map((s) => ({ id: s.id, name: s.name, description: s.description, weight: s.weight, pct: s.pct })), mustRed, gaps, strengths };
}

export function lightFor(score: number): { label: "Red" | "Amber" | "Green"; color: string } {
  if (score <= 2) return { label: "Red", color: "#C62828" };
  if (score === 3) return { label: "Amber", color: "#EF6C00" };
  return { label: "Green", color: "#2E7D32" };
}
