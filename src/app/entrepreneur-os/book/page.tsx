import { buildMetadata } from "@/lib/metadata";
import Link from "next/link";
import Image from "next/image";
import EosBookClient from "@/components/eos/EosBookClient";

export const metadata = buildMetadata({
  title: "The Entrepreneur Operating System: build a business that runs beyond you",
  description:
    "The Entrepreneur Operating System: twenty-five chapters across five operating systems. By Shina Salako.",
  path: "/entrepreneur-os/book",
});

const parts = [
  { part: "Part One: Founder OS", name: "The Builder", desc: "Before you build the business, you must build the founder. Vision, mindset, discipline, leadership, and decision-making capacity. Most founder books treat this as self-help. This book treats it as the most expensive system in your P&L." },
  { part: "Part Two: Market OS", name: "The Map", desc: "A business does not exist because the founder has an idea. It exists because a customer has a problem. Identifying real market problems, validating demand, studying the landscape, and finding the gap nobody else is naming." },
  { part: "Part Three: Model OS", name: "The Engine", desc: "A business idea is not the same as a business model. How your business will make money, deliver value, price properly, package the solution, and create an offer that makes financial sense." },
  { part: "Part Four: Management OS", name: "The Skeleton", desc: "Growth without structure creates chaos. Roles, workflows, documentation, delegation, cash flow, compliance, team systems, and operational discipline." },
  { part: "Part Five: Momentum OS", name: "The Loop", desc: "A good business must be visible, trusted, chosen, and remembered. Sales, marketing, partnerships, customer experience, referrals, retention, and scalable growth." },
];

const forYou = [
  { see: "Your phone is the help desk. Staff wait for your yes on every decision.", start: "Part One: Founder OS" },
  { see: "You have customers, but every month feels like starting from zero again.", start: "Part Two: Market OS" },
  { see: "Money comes in, yet you are never quite sure where it goes.", start: "Part Three: Model OS" },
  { see: "You have a team, but when you step away, things slow down or break.", start: "Part Four: Management OS" },
  { see: "You set big goals in January and lose track of them by March.", start: "Part Five: Momentum OS" },
];

const teamPlan = [
  { week: "Week 1", part: "Founder OS", ask: "Which decisions still wait for the founder, and which could the team make?" },
  { week: "Week 2", part: "Market OS", ask: "Who exactly is our customer, and what problem are we really solving for them?" },
  { week: "Week 3", part: "Model OS", ask: "Which product or service makes us the most money, and which costs us the most?" },
  { week: "Week 4", part: "Management OS", ask: "What one process should we write down this month so it runs without the founder?" },
  { week: "Week 5", part: "Momentum OS", ask: "What are our three priorities for the next 90 days, and who owns each one?" },
];

const chapters = [
  { part: "Part One: Founder OS", name: "The Builder", items: ["The Entrepreneurial Journey", "The Million-Dollar Entrepreneur Mindset", "Your Role As The CEO", "The Discipline Of Controlled Failure", "Your Vision, Values, And Personal Prize"] },
  { part: "Part Two: Market OS", name: "The Map", items: ["Why Businesses Exist To Solve Problems", "Validating Your Business Idea Before You Build", "Knowing Who You Truly Serve", "Understanding The Market Landscape", "Finding The Gap In The Market"] },
  { part: "Part Three: Model OS", name: "The Engine", items: ["Designing Your Business Model", "Creating An Offer People Want", "Pricing For Profit, Not Survival", "The Offer Behind The Price", "Revenue, Profit, And Cash Flow Logic"] },
  { part: "Part Four: Management OS", name: "The Skeleton", items: ["Structure Is What Survives You", "The Documented Business", "Delegation And The End Of Founder Bottleneck", "The Risks You Cannot See Yet", "The Team That Outlasts You"] },
  { part: "Part Five: Momentum OS", name: "The Loop", items: ["Sales Without Sleaze", "Marketing That Speaks To Real Pain", "Customer Experience And Retention", "Building Strategic Relationships", "Scaling Without Losing Control"] },
];

const bookBenefits = [
  { timing: "1 · Paperback", title: "The printed book", desc: "Over 230 pages to keep on your desk and write in. Delivery included anywhere in Nigeria." },
  { timing: "2 · eBook", title: "Read it today", desc: "The eBook arrives in your inbox straight after payment. Read it on any device." },
  { timing: "3 · Start where you're weakest", title: "Your own reading order", desc: "Take the Founder Diagnostic and start with the Part that covers your weakest system. Then read the rest in order." },
  { timing: "4 · Go deeper", title: "A CLARITY call with Shina", desc: "45 minutes one-to-one to agree the one thing to fix first. ₦25,000, and the fee counts towards Beyond You." },
  { timing: "5 · The launch", title: "Reset 3.0, 30 January 2027", desc: "The official launch of the book. One day to put your dream to the test with Shina and guest speakers." },
  { timing: "6 · Lead the team", title: "Leadership in Practice", desc: "The companion eBook: 100 one-page tools to delegate, run meetings and hold your team accountable. ₦10,000.", href: "/entrepreneur-os/leadership-in-practice" },
];

const bookFaq = [
  {
    q: "Which format should I buy?",
    a: "The paperback (₦25,000) if you like to write in your books and keep them on your desk. The eBook (₦12,500) if you want to start reading today. Both (₦30,000) if you want to start today and keep a copy on your desk.",
  },
  {
    q: "How long does delivery take?",
    a: "The paperback is delivered anywhere in Nigeria, usually 2 to 3 days in Lagos. Delivery is included in the price. The eBook arrives in your inbox straight after payment.",
  },
  {
    q: "Is this book for me if I'm only starting?",
    a: "Yes. Part Two helps you check the idea and the market before you spend money, and Part Three helps you price and package it. If you already run a business, start with the Part the Founder Diagnostic shows is weakest.",
  },
  {
    q: "Can I buy copies for my team?",
    a: "Yes. Buy one copy for each person, or email hello@shinasalako.com about a bulk order.",
  },
  {
    q: "What if it isn't right for me?",
    a: "Unopened paperbacks can be returned within 7 days of delivery for a full refund, minus delivery. eBooks can't be refunded once downloaded. If a download doesn't work, email us within 48 hours and we'll fix it.",
  },
];

export default function EosBookPage() {
  return (
    <main>
      {/* Hero */}
      <header className="py-16 md:py-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <Image
                src="/images/cover-eos.jpg"
                alt="The Entrepreneur Operating System book cover"
                width={280} height={400}
                className="rounded-md"
                style={{ boxShadow: "0 28px 58px -14px rgba(20,33,61,.45)" }}
                priority
              />
            </div>
            <div>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
                The Entrepreneur Operating System · by Shina Salako
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl mb-3" style={{ color: "var(--navy)" }}>
                Build a business that runs beyond you.
              </h1>
              <p className="font-serif italic text-base md:text-lg mb-4" style={{ color: "var(--ink-soft)" }}>
                The five systems every business needs to start, structure, grow and scale, so it stops depending on you for everything.
              </p>
              <p className="text-sm mb-6" style={{ color: "var(--ink-soft)" }}>
                Over 230 pages. 25 chapters across five operating systems. Paperback ₦25,000, eBook ₦12,500, or both for ₦30,000.
              </p>
              <div className="mb-5">
                <Link
                  href="#buy"
                  className="inline-block text-center px-7 py-3.5 rounded-full text-sm font-semibold border-0"
                  style={{ background: "var(--amber)", color: "#fff" }}
                >
                  Get the book from ₦12,500
                </Link>
                <Link href="#inside" className="ml-5 text-sm font-semibold" style={{ color: "var(--navy)" }}>
                  See what&rsquo;s inside ↓
                </Link>
              </div>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                Paperback delivered anywhere in Nigeria, Lagos in 2 to 3 days. eBook delivered to your inbox straight away. Officially launching at{" "}
                <Link href="/entrepreneur-os/reset" style={{ color: "var(--amber)" }}>Reset 3.0</Link> on{" "}
                <strong style={{ color: "var(--navy)" }}>30 January 2027</strong>.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Pull quote */}
      <section className="py-12 md:py-16 text-center" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="font-serif italic text-xl sm:text-2xl md:text-3xl leading-relaxed mb-4" style={{ color: "var(--cream)" }}>
            &ldquo;A founder is not a business. A founder is a bottleneck wearing a job title.&rdquo;
          </p>
          <p className="text-sm" style={{ color: "rgba(235,243,251,0.6)" }}>From the book</p>
        </div>
      </section>

      {/* Is this book for you */}
      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "860px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>Is this book for you?</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-3 text-center" style={{ color: "var(--navy)" }}>
            You will see yourself in at least one of these.
          </h2>
          <p className="text-sm md:text-base text-center mb-8" style={{ color: "var(--ink-soft)" }}>
            The book is not only for big companies. It is for any founder with customers, a small team and a business that still leans on them. Find your line, and start with that part.
          </p>
          <ul className="space-y-3 list-none p-0">
            {forYou.map((f) => (
              <li key={f.start} className="rounded-lg p-4 md:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2" style={{ background: "#fff", border: "1px solid var(--line)", borderLeft: "4px solid var(--amber)" }}>
                <span className="text-sm md:text-base" style={{ color: "var(--ink)" }}>{f.see}</span>
                <span className="text-xs font-bold uppercase tracking-wide whitespace-nowrap" style={{ color: "var(--amber)" }}>Start with {f.start.split(": ")[1]}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-center mt-6" style={{ color: "var(--muted)" }}>
            Not launched yet? The book starts at the very beginning, and the free{" "}
            <Link href="/entrepreneur-os/ready" style={{ color: "var(--amber)" }}>Launch Readiness Test</Link> shows what to sort out first.
          </p>
        </div>
      </section>

      {/* What's inside */}
      <section className="py-16 md:py-24" style={{ background: "#fff" }} id="inside">
        <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>What&rsquo;s inside</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-3 text-center" style={{ color: "var(--navy)" }}>
            Five parts. Twenty-five chapters. One way of seeing your business.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {parts.map((p) => (
              <div key={p.part} className="rounded-lg p-6" style={{ background: "var(--cream)", border: "1px solid var(--line)" }}>
                <p className="text-[10px] tracking-widest uppercase font-bold mb-2" style={{ color: "var(--amber)" }}>{p.part}</p>
                <h3 className="font-serif text-xl mb-3" style={{ color: "var(--navy)" }}>{p.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{p.desc}</p>
                {p.part.includes("Management OS") && (
                  <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--line)" }}>
                    <p className="text-xs mb-1" style={{ color: "var(--muted)" }}>Companion eBook for this part</p>
                    <Link href="/entrepreneur-os/leadership-in-practice" className="text-sm font-semibold" style={{ color: "var(--amber)" }}>
                      Leadership in Practice: 100 tools to delegate and lead your team →
                    </Link>
                  </div>
                )}
              </div>
            ))}
            <div className="rounded-lg p-6" style={{ background: "var(--navy)" }}>
              <p className="text-[10px] tracking-widest uppercase font-bold mb-2" style={{ color: "rgba(235,243,251,0.6)" }}>Start here</p>
              <h3 className="font-serif text-xl mb-3" style={{ color: "#fff" }}>Which Part first?</h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(235,243,251,0.85)" }}>
                The free 12-minute Founder Diagnostic names your weakest system, explains what it is costing you, and gives you your first move. Start the book there.
              </p>
              <Link href="/entrepreneur-os/diagnostic" className="text-sm font-semibold" style={{ color: "var(--amber)" }}>
                Take the diagnostic →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Prologue excerpt */}
      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>From the prologue</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8 text-center" style={{ color: "var(--navy)" }}>A read from the opening pages</h2>
          <div className="bg-white rounded-lg p-8 md:p-10" style={{ border: "1px solid var(--line)" }}>
            {[
              "In 2009, a neighbour gifted me ₦30,000. He had heard I was struggling to make rent on my apartment, and he wrote me a cheque without ceremony. I did not cash it. I sat with the cheque for weeks.",
              "By the time he noticed and reached out to ask why, I had decided I did not want to use the money for rent. I wanted to use it to start a business. I told him so. I asked whether the gift would still hold if I used it that way instead. He said yes.",
              "I bought a laptop. Started an SMS gateway in Lagos. It worked for a while.",
              "By 2011 I had moved into fleet management, installing tracking devices in the cars of banks and logistics companies in Lagos. That was the business that actually taught me what running a business meant.",
              "One day in 2012, a mentor sat me down and said a sentence I argued with in my head for a year before I understood what he was saying.",
            ].map((para, i) => (
              <p key={i} className="font-serif text-base md:text-lg leading-relaxed mb-5" style={{ color: "var(--ink)" }}>
                {para}
              </p>
            ))}
            <blockquote
              className="font-serif italic text-lg md:text-xl leading-relaxed my-6 pl-5"
              style={{ color: "var(--navy)", borderLeft: "4px solid var(--amber)" }}
            >
              &ldquo;Everything in this business depends on you, and that is the problem.&rdquo;
            </blockquote>
            <p className="font-serif text-base md:text-lg leading-relaxed" style={{ color: "var(--ink)" }}>
              This book is what I wish someone had handed the 2009 version of me.
            </p>
          </div>
        </div>
      </section>

      {/* Table of contents */}
      <section className="py-16 md:py-24" style={{ background: "#fff" }}>
        <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>Table of contents</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-10 text-center" style={{ color: "var(--navy)" }}>All twenty-five chapters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {chapters.map((p) => (
              <div key={p.part}>
                <p className="text-[10px] tracking-widest uppercase font-bold mb-1" style={{ color: "var(--amber)" }}>{p.part}</p>
                <h3 className="font-serif text-lg mb-4" style={{ color: "var(--navy)" }}>{p.name}</h3>
                <ul className="space-y-2 list-none p-0">
                  {p.items.map((ch, i) => (
                    <li key={ch} className="flex items-start gap-3 text-sm py-1.5" style={{ borderBottom: "1px solid var(--line)", color: "var(--ink-soft)" }}>
                      <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "var(--cream)", color: "var(--navy)" }}>{i + 1}</span>
                      {ch}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why this book */}
      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>Why this book</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8 text-center" style={{ color: "var(--navy)" }}>The book most business books are not.</h2>
          <ul className="space-y-5">
            {[
              { label: "It is not motivational.", body: "If you are looking for inspiration, this is the wrong book. If you are looking for what to do on Monday morning, this is the right one." },
              { label: "It is not theory.", body: "Seventeen years of operating across SMS, fleet management, consulting, and corporate leadership development, distilled into language you can use the same day." },
              { label: "It is not soft.", body: "The book names what most business advice will not: that you, the founder, are usually the system that is leaking." },
              { label: "It is for the working founder.", body: "Lagos. Nairobi. Accra. New York. Anywhere a founder is doing the work and wondering why hard work alone is not producing the next level." },
            ].map((item) => (
              <li key={item.label} className="text-sm md:text-base leading-relaxed pl-5" style={{ borderLeft: "3px solid var(--amber)", color: "var(--ink-soft)" }}>
                <strong style={{ color: "var(--navy)" }}>{item.label}</strong> {item.body}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What you get */}
      <section className="py-16 md:py-24" style={{ background: "#fff", borderTop: "4px solid var(--amber)" }}>
        <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--amber)" }}>What you get</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-3 text-center" style={{ color: "var(--navy)" }}>
            The book is the start. Here is how to get the most from it.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
            {bookBenefits.map((b) => (
              <div key={b.timing} className="rounded-lg p-6" style={{ background: "var(--cream)", border: "1px solid var(--line)", borderTop: "4px solid var(--amber)" }}>
                <p className="text-[10px] tracking-widest uppercase font-bold mb-2" style={{ color: "var(--amber)" }}>{b.timing}</p>
                <h3 className="font-serif text-lg mb-3" style={{ color: "var(--navy)" }}>{b.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{b.desc}</p>
                {"href" in b && b.href ? (
                  <Link href={b.href} className="inline-block mt-3 text-sm font-semibold" style={{ color: "var(--amber)" }}>See the book →</Link>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Read it with your team */}
      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }} id="team">
        <div style={{ maxWidth: "960px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>For your team</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-3 text-center" style={{ color: "var(--navy)" }}>
            Read it with your managers, one part a week.
          </h2>
          <p className="text-sm md:text-base text-center mb-8 max-w-2xl mx-auto" style={{ color: "var(--ink-soft)" }}>
            A business runs beyond you when your team sees it the way you do. Give each manager a copy, read one part a week, and spend 30 minutes on one question together.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {teamPlan.map((w) => (
              <div key={w.week} className="rounded-lg p-5" style={{ background: "#fff", border: "1px solid var(--line)", borderTop: "4px solid var(--amber)" }}>
                <p className="text-[10px] tracking-widest uppercase font-bold mb-1" style={{ color: "var(--amber)" }}>{w.week}</p>
                <h3 className="font-serif text-lg mb-2" style={{ color: "var(--navy)" }}>{w.part}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{w.ask}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-8">
            <a href="mailto:hello@shinasalako.com?subject=Team%20copies%20of%20The%20Entrepreneur%20Operating%20System" className="inline-block px-6 py-3 rounded-full text-sm font-semibold" style={{ background: "var(--navy)", color: "#fff" }}>
              Order copies for your team
            </a>
            <Link href="/entrepreneur-os/workshop" className="text-sm font-semibold" style={{ color: "var(--amber)" }}>
              Or have Shina run it with your team →
            </Link>
          </div>
          <p className="text-xs text-center mt-3" style={{ color: "var(--muted)" }}>Team orders: email hello@shinasalako.com with how many copies you need.</p>
        </div>
      </section>

      {/* Questions */}
      <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Questions</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-6" style={{ color: "var(--navy)" }}>Before you buy</h2>
          <div className="divide-y" style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            {bookFaq.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer font-semibold text-base list-none flex justify-between gap-4" style={{ color: "var(--navy)" }}>
                  {f.q}
                  <span className="shrink-0" style={{ color: "var(--amber)" }}>+</span>
                </summary>
                <p className="text-sm leading-relaxed mt-3" style={{ color: "var(--ink-soft)" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Buy section: client component with real Paystack */}
      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }} id="buy">
        <div style={{ maxWidth: "680px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>Get your copy</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4 text-center" style={{ color: "var(--navy)" }}>Start building a business that runs beyond you</h2>
          <p className="text-sm mb-8 text-center" style={{ color: "var(--muted)" }}>
            Payment processed securely via Paystack. Nigerian cards, bank transfer, and USSD supported.
          </p>
          <EosBookClient />
        </div>
      </section>
    </main>
  );
}
