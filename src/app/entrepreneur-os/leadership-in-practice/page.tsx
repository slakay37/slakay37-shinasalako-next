import { buildMetadata } from "@/lib/metadata";
import Link from "next/link";
import Image from "next/image";
import LipBuyClient from "@/components/eos/LipBuyClient";

export const metadata = buildMetadata({
  title: "Leadership in Practice: 100 Tools to Lead & Manage Your Team",
  description:
    "Leadership in Practice, Founder Edition. 100 one-page tools to delegate, run meetings, give feedback, handle difficult conversations and hold your team accountable. eBook, ₦10,000. By Shina Salako.",
  path: "/entrepreneur-os/leadership-in-practice",
});

const chapters = [
  { n: 1, name: "Lead with Purpose", system: "Founder", desc: "Turn the picture in your head into a direction your team can see and own." },
  { n: 2, name: "Delegate & Follow Up", system: "Founder", desc: "Hand over work clearly, stop being the bottleneck, and make sure it gets done." },
  { n: 3, name: "Clear Roles & Expectations", system: "Management", desc: "Scorecards, SOPs, authority limits and onboarding, so nobody has to guess." },
  { n: 4, name: "Meetings that End in Agreements", system: "Momentum", desc: "Huddles, weekly KPI reviews and action trackers that keep the team moving." },
  { n: 5, name: "Communicate with Impact", system: "Founder", desc: "Clear messages, WhatsApp group rules and how to announce a change." },
  { n: 6, name: "Feedback & Coaching", system: "Management", desc: "SBI feedback, GROW coaching and one-on-ones that help people grow." },
  { n: 7, name: "Difficult Conversations", system: "Founder", desc: "Plan the hard talk, handle excuses and anger, and say no well." },
  { n: 8, name: "Accountability & Performance", system: "Momentum", desc: "Performance agreements, weekly commitments and training before you promote." },
  { n: 9, name: "Motivate & Develop Your Team", system: "Management", desc: "Stay interviews, career paths, cross-training and succession." },
  { n: 10, name: "Solve Problems & Decide Together", system: "Momentum", desc: "5 Whys, decision matrices, after-action reviews and pre-mortems." },
];

const card = [
  { t: "Title & purpose", d: "What the tool is and when to use it, in one line." },
  { t: "The picture", d: "A real Nigerian workplace, so you can see the tool in action." },
  { t: "Steps", d: "How to use it, in 3 to 5 numbered steps." },
  { t: "Keys", d: "What makes it work, and the mistakes to avoid." },
  { t: "In practice", d: "A worked example from a shop, a clinic, an agency or a startup." },
];

const pages = [
  { src: "/images/lip/tool.jpg", alt: "Tool 18, Get Out of the Bottleneck", label: "A tool card" },
  { src: "/images/lip/fits.jpg", alt: "Where this book fits in The Entrepreneur Operating System", label: "Where it fits in the five systems" },
  { src: "/images/lip/checkpoint.jpg", alt: "A chapter checkpoint page", label: "A chapter checkpoint" },
];

const faqs = [
  {
    q: "Who is this book for?",
    a: "Founders building their first team, and anyone who has just become a manager. The examples come from Nigerian bakeries, boutiques, clinics, salons, agencies and restaurants.",
  },
  {
    q: "What format is it?",
    a: "A 126-page PDF eBook. It arrives in your inbox straight after payment. Read it on your phone, or print the tool cards for your team.",
  },
  {
    q: "Can I try it before I buy?",
    a: "Yes. Get 10 of the tools free and use one with your team this week.",
  },
  {
    q: "How does it fit with The Entrepreneur Operating System?",
    a: "It is the people side of the book. Its chapters build three of the five systems: Founder, Management and Momentum.",
  },
  {
    q: "Can I get a refund?",
    a: "eBooks can't be refunded once downloaded, which is why the 10 free tools are there to try first. If your download doesn't work, email hello@shinasalako.com within 48 hours and we'll fix it.",
  },
];

export default function LeadershipInPracticePage() {
  return (
    <main>
      {/* Hero */}
      <header className="py-16 md:py-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <Image
                src="/images/lip/cover.jpg"
                alt="Leadership in Practice, Founder Edition, book cover"
                width={300} height={424}
                className="rounded-md"
                style={{ boxShadow: "0 28px 58px -14px rgba(20,33,61,.45)" }}
                priority
              />
            </div>
            <div>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Leadership in Practice · Founder Edition · eBook</p>
              <h1 className="font-serif text-3xl sm:text-4xl mb-3" style={{ color: "var(--navy)" }}>
                Lead your team without everything waiting for you.
              </h1>
              <p className="font-serif italic text-base md:text-lg mb-4" style={{ color: "var(--ink-soft)" }}>
                100 one-page tools to lead and manage your team, explained visually.
              </p>
              <p className="text-sm mb-6 leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                For founders building their first team. Delegate with clarity, prepare difficult conversations and turn meetings into
                agreements, one page at a time. By <strong style={{ color: "var(--navy)" }}>Shina Salako</strong>.
              </p>
              <div className="mb-5">
                <Link href="#buy" className="inline-block text-center px-7 py-3.5 rounded-full text-sm font-semibold border-0" style={{ background: "var(--amber)", color: "#fff" }}>
                  Get the eBook · ₦10,000
                </Link>
                <Link href="/free/lead" className="ml-5 text-sm font-semibold" style={{ color: "var(--navy)" }}>
                  Try 10 tools free →
                </Link>
              </div>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                126 pages. PDF delivered to your inbox straight after payment. Read it on your phone or print the cards for your team.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* The problem */}
      <section className="py-12 md:py-16 text-center" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="font-serif italic text-xl sm:text-2xl md:text-3xl leading-relaxed mb-4" style={{ color: "var(--cream)" }}>
            &ldquo;You started your business to build something. Then the team arrived, and with it, questions only you seemed able to answer.&rdquo;
          </p>
          <p className="text-sm" style={{ color: "rgba(235,243,251,0.6)" }}>From the opening page</p>
        </div>
      </section>

      {/* How each tool works */}
      <section className="py-16 md:py-24" style={{ background: "#fff" }}>
        <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>How it works</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-3 text-center" style={{ color: "var(--navy)" }}>One tool. One page. Use it the same day.</h2>
          <p className="text-sm md:text-base mb-10 text-center mx-auto" style={{ color: "var(--ink-soft)", maxWidth: "640px" }}>
            Read a chapter from start to finish, or go straight to the tool you need tonight. Every card follows the same layout.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {card.map((c, i) => (
              <div key={c.t} className="rounded-lg p-5" style={{ background: "var(--cream)", border: "1px solid var(--line)" }}>
                <span className="inline-flex w-7 h-7 rounded-full items-center justify-center text-xs font-bold mb-3" style={{ background: "var(--navy)", color: "#fff" }}>{i + 1}</span>
                <h3 className="font-serif text-lg mb-2" style={{ color: "var(--navy)" }}>{c.t}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Look inside */}
      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>Look inside</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-10 text-center" style={{ color: "var(--navy)" }}>What the pages look like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pages.map((p) => (
              <figure key={p.src} className="m-0">
                <Image src={p.src} alt={p.alt} width={900} height={1272} className="rounded-md w-full h-auto" style={{ boxShadow: "0 18px 40px -16px rgba(20,33,61,.35)" }} />
                <figcaption className="text-sm text-center mt-3" style={{ color: "var(--ink-soft)" }}>{p.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Chapters */}
      <section className="py-16 md:py-24" style={{ background: "#fff" }} id="inside">
        <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>What&rsquo;s inside</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-3 text-center" style={{ color: "var(--navy)" }}>Ten chapters. Ten tools in each.</h2>
          <p className="text-sm md:text-base mb-10 text-center mx-auto" style={{ color: "var(--ink-soft)", maxWidth: "680px" }}>
            This book is the people side of <Link href="/entrepreneur-os/book" style={{ color: "var(--amber)" }}>The Entrepreneur Operating System</Link>. Its
            chapters build three of the five systems: Founder, Management and Momentum. Each chapter ends with a checkpoint page you can use as a
            handout with your team.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {chapters.map((c) => (
              <div key={c.n} className="flex gap-4 py-4" style={{ borderBottom: "1px solid var(--line)" }}>
                <span className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "var(--cream)", color: "var(--navy)" }}>{c.n}</span>
                <div>
                  <h3 className="font-serif text-lg mb-1" style={{ color: "var(--navy)" }}>
                    {c.name}{" "}
                    <span className="text-[10px] tracking-widest uppercase font-bold align-middle ml-1" style={{ color: "var(--amber)" }}>{c.system}</span>
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why I wrote it */}
      <section className="py-16 md:py-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>Why I wrote it</p>
          <div className="bg-white rounded-lg p-8 md:p-10" style={{ border: "1px solid var(--line)" }}>
            {[
              "For years, every decision in my business waited for my yes. Even on a trip to Dubai, I was still approving things from my hotel room. My team couldn't move without me.",
              "I also once promoted a young man to assistant supervisor without training him first. It went wrong the very next day, and the failure was mine, not his.",
              "These are the tools I now use to lead my own team. I've written them for founders building their first team, with examples from bakeries, boutiques, clinics, salons, agencies and restaurants.",
            ].map((p, i) => (
              <p key={i} className="font-serif text-base md:text-lg leading-relaxed mb-5" style={{ color: "var(--ink)" }}>{p}</p>
            ))}
            <p className="text-sm font-semibold" style={{ color: "var(--navy)" }}>Shina Salako</p>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="py-16 md:py-20" style={{ background: "#fff" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Questions</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-6" style={{ color: "var(--navy)" }}>Before you buy</h2>
          <div className="divide-y" style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            {faqs.map((f) => (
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

      {/* Buy */}
      <section className="py-16 md:py-24" style={{ background: "#fff", borderTop: "4px solid var(--amber)" }} id="buy">
        <div style={{ maxWidth: "640px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--amber)" }}>Get your copy</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8 text-center" style={{ color: "var(--navy)" }}>Start leading a team that moves without you</h2>
          <LipBuyClient />
          <p className="text-sm text-center mt-8" style={{ color: "var(--ink-soft)" }}>
            Not sure yet? <Link href="/free/lead" style={{ color: "var(--amber)", fontWeight: 600 }}>Get 10 of the tools free</Link> and try one with your team this week.
          </p>
        </div>
      </section>
    </main>
  );
}
