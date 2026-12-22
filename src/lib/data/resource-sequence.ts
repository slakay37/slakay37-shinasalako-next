/**
 * Follow-up emails for people who download a free resource (/free/<slug>).
 * Email 1 is specific to the resource; emails 2 to 4 are shared and move the
 * reader from the resource to the diagnostic, a CLARITY call and Beyond You.
 * {{name}} = escaped first name, {{resource}} = resource name, {{link}} = PDF link.
 * Copy is in Shina's voice. Keep it plain: no hype words, no countdowns.
 */

export const RESOURCE_SEQUENCE_DAYS = [1, 3, 6, 10];

/** Email 1 (day 1): one practical way to start, per resource. */
export const resourceFirstStep: Record<string, { subject: string; body: string }> = {
  sop: {
    subject: "Start your week log today, not Monday",
    body: `
      <p>Hi {{name}},</p>
      <p>Yesterday you downloaded the Four Questions Task Audit. Here is the one thing that makes it work: start the week log today, even if today is half gone.</p>
      <p>Keep a notebook or a note on your phone open, and write down everything you do, however small. The call you returned. The payment you approved. The question only you could answer. Don't judge any of it yet.</p>
      <p>When I did this, the list surprised me. Half of it was work I was doing out of habit, not because only I could do it.</p>
      <p>At the end of the week, run each task through the four questions. You'll find your first SOP in the "Delegate" column.</p>
      <p>Lost the PDF? <a href="{{link}}">Here it is again</a>.</p>
    `,
  },
  cash: {
    subject: "Do the cash check before the month closes",
    body: `
      <p>Hi {{name}},</p>
      <p>Yesterday you downloaded the Cash and Margin Check. The best time to use it is the last Friday of the month, but don't wait for that to do Part A the first time.</p>
      <p>Open your bank app and fill in the six lines today: what you started the month with, what came in, what went out, what you're owed and what you owe. It takes about 20 minutes.</p>
      <p>On our first big contract, we had to fund the work before we could invoice it. Knowing those six numbers is what kept us breathing. Cash flow is the oxygen of a business.</p>
      <p>Lost the PDF? <a href="{{link}}">Here it is again</a>.</p>
    `,
  },
  grow: {
    subject: "Pick your three growth moves this week",
    body: `
      <p>Hi {{name}},</p>
      <p>Yesterday you downloaded the Founder Growth Plan. The page that matters most is Step 2: one book, one person ahead of you, one room to be in.</p>
      <p>Fill in those three blanks this week. Don't overthink the book. Pick the one that speaks to the problem you're facing right now.</p>
      <p>There was a season when I stopped growing, and my business stopped with me. What moved me forward was exactly these three things: reading on purpose, learning from people who had gone ahead, and getting into the right rooms.</p>
      <p>Lost the PDF? <a href="{{link}}">Here it is again</a>.</p>
    `,
  },
  customer: {
    subject: "Write your one sentence first, even if it's rough",
    body: `
      <p>Hi {{name}},</p>
      <p>Yesterday you downloaded the Ideal Customer One-Pager. Here is how to get the most from it: think of one real customer you'd love ten more of, and answer the ten questions about that person, not about customers in general.</p>
      <p>Then write your one sentence. It will be rough the first time. That's fine. A rough sentence about one real customer beats a polished sentence about "everybody".</p>
      <p>My first business worked because I knew exactly who needed it: schools, churches and anyone advertising in the back pages of the newspapers.</p>
      <p>Lost the PDF? <a href="{{link}}">Here it is again</a>.</p>
    `,
  },
  rhythm: {
    subject: "Run your first 15-minute huddle tomorrow",
    body: `
      <p>Hi {{name}},</p>
      <p>Yesterday you downloaded the Weekly Rhythm Kit. Don't wait to set everything up. Pick a time and run your first 15-minute huddle tomorrow morning.</p>
      <p>Three questions only: what did you finish yesterday, what's your one most important task today, and what's stuck? Start on time, even if someone is late, and solve problems after the huddle, not during it.</p>
      <p>I started our huddle myself, ran it for a while, then handed it to the supervisors. Now I just ask how it went. It started with one morning.</p>
      <p>Lost the PDF? <a href="{{link}}">Here it is again</a>.</p>
    `,
  },
  loop: {
    subject: "Your last ten customers are telling you something",
    body: `
      <p>Hi {{name}},</p>
      <p>Yesterday you downloaded the Repeat and Referral Check. Step 1 takes about 15 minutes: list your last ten customers and answer three questions for each.</p>
      <p>Do it today, while it's fresh. Most founders find the same pattern: good customers who bought once and were never asked to come back or to refer anyone.</p>
      <p>Then pick just one habit from Step 3 and start it this week. A 30-day check-in call with every new customer is a good place to begin.</p>
      <p>Lost the PDF? <a href="{{link}}">Here it is again</a>.</p>
    `,
  },
  lead: {
    subject: "Pick one tool and use it this week",
    body: `
      <p>Hi {{name}},</p>
      <p>Yesterday you downloaded the Leadership in Practice sampler. Ten tools is a lot to start with, so don't. Pick one.</p>
      <p>If every decision still waits for you, start with Get Out of the Bottleneck: list the decisions that wait for your yes, pick the three that come up most often, and write a simple rule for each. If you're about to promote someone, start with Train Before You Promote. I once skipped that step, and it went wrong the very next day.</p>
      <p>Use the tool with your team this week, then reply and tell me what changed.</p>
      <p>When you're ready for the other 90 tools, the full book is <a href="https://shinasalako.com/entrepreneur-os/leadership-in-practice">₦10,000 here</a>.</p>
      <p>Lost the PDF? <a href="{{link}}">Here it is again</a>.</p>
    `,
  },
};

/** Emails 2 to 4: shared across all six resources. */
export const resourceSharedEmails: { subject: string; body: string }[] = [
  {
    subject: "The one system holding your business back",
    body: `
      <p>Hi {{name}},</p>
      <p>The {{resource}} you downloaded works on one part of your business. But every business runs on five systems: Founder, Market, Model, Management and Momentum. When growth stalls, one of them is usually leaking, and it isn't always the one we expect.</p>
      <p>In the early days of my business, I thought our problem was sales. It was really that everything ran through me. I was fixing the wrong system.</p>
      <p>I built a free Founder Diagnostic from my book, <em>The Entrepreneur Operating System</em>. It's 15 questions, takes about 12 minutes, and your result comes to your inbox, showing which system to fix first.</p>
      <p><a href="https://shinasalako.com/entrepreneur-os/diagnostic">Take the Founder Diagnostic</a></p>
    `,
  },
  {
    subject: "Let's pick the one thing to fix first",
    body: `
      <p>Hi {{name}},</p>
      <p>Most founders I meet aren't short of ideas. They're short of clarity about which problem to solve first. So they work hard on everything, and nothing changes much.</p>
      <p>That's what a CLARITY call is for. It's 45 minutes, one-to-one with me. We look at where your business is stuck and agree the one thing to fix first, so your next 30 days of effort go into the right work.</p>
      <p>It costs &#8358;25,000. If you then join Beyond You within 14 days, the full fee counts towards it.</p>
      <p><a href="https://shinasalako.com/entrepreneur-os/clarity">Book a CLARITY call</a></p>
    `,
  },
  {
    subject: "Three evenings with your business on the table",
    body: `
      <p>Hi {{name}},</p>
      <p>You know that feeling when you can't take a day off, because every call, payment and complaint still comes to you? I lived there for years.</p>
      <p>Beyond You is where we fix that together. Three live evenings working through the five systems of <em>The Entrepreneur Operating System</em> with your own business on the table. You leave with written systems for how it runs, and a 30-day follow-up to check what's working.</p>
      <p>The next cohort runs live online, Thursday 11 to Saturday 13 March 2027, so you can join from anywhere. If you've had a CLARITY call, your &#8358;25,000 comes off the fee when you join within 14 days of the call.</p>
      <p><a href="https://shinasalako.com/entrepreneur-os/beyond-you">See Beyond You and reserve your place</a></p>
      <p>Whatever you decide, keep using the {{resource}}. Small, steady changes are how a business starts to work beyond you.</p>
    `,
  },
];

export const resourceSequenceFooter = `
  <p>Shina</p>
  <p style="font-size:12px;color:#5b6b7d;">You're getting this because you downloaded a free resource from shinasalako.com. Reply STOP and you won't get the rest of these emails.</p>
`;
