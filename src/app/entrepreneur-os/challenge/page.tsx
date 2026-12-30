import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import EosChallengeRegister from "@/components/eos/EosChallengeRegister";
import ChallengeReminder from "@/components/eos/ChallengeReminder";

export const metadata = buildMetadata({
  title: "14-Day Founder Systems Challenge",
  description:
    "In 14 days, stop being the person your business waits for. One task a day, three live Zoom calls and a members' WhatsApp group, from Monday 11 January 2027. ₦5,000, with a full refund after Day 3 if it isn't useful.",
  path: "/entrepreneur-os/challenge",
});

const details = [
  { label: "Starts", value: "Mon 11 January" },
  { label: "Each day", value: "About 15 minutes" },
  { label: "Length", value: "14 days" },
  { label: "Fee", value: "₦5,000" },
];

const proof = [
  { number: "2009", label: "Started with ₦30,000" },
  { number: "Author", label: "The Entrepreneur Operating System" },
  { number: "Maxwell", label: "Certified leadership coach" },
];

const pains = [
  {
    title: "Your team waits for your yes",
    desc: "Approvals, prices, complaints, even emails. Nothing moves until you reply, so your phone never rests.",
  },
  {
    title: "You can’t take a week off",
    desc: "You already know what happens when you’re not there, so the trip waits, and so does the rest of your life.",
  },
  {
    title: "You’re busy but not sure what’s working",
    desc: "Money comes in and goes out, but you couldn’t say your real margin or what your cash looks like next month.",
  },
];

const before = [
  "Every decision comes back to you",
  "How things are done lives in your head",
  "You guess where your time goes",
  "You’re not sure what you keep from each sale",
  "Handing over work has gone wrong before",
];

const after = [
  "You know which of your five systems is leaking",
  "You’ve seen where your time really goes",
  "You know your real margin and your cash for 30 days",
  "Your first SOP is written, and one task is handed over",
  "You have a one-page plan for what to fix first",
];

const outcomes = [
  "Find which of your five systems is leaking, using the Founder Diagnostic",
  "See where your time really goes, and the decisions only you are making",
  "Describe your best customer in one sentence and find where they come from",
  "Know your real margin and your cash for the next 30 days",
  "Write your first SOP and hand one task to someone else",
  "Finish with a one-page plan for what to fix first",
];

const included = [
  { label: "14 morning emails", desc: "One task a day, about 15 minutes, with a real example from my own business." },
  { label: "The challenge workbook", desc: "A page for every day and your one-page plan at the end." },
  { label: "Three live calls on Zoom", desc: "Kick-off on Sunday 10 January, a Q&A on Monday 18 January and a wrap-up on Sunday 24 January, all at 7pm Lagos time." },
  { label: "A members' WhatsApp group", desc: "Post DONE each day, see others moving, and get a voice note from me on the harder days." },
];

const faqs = [
  {
    q: "Who is this for?",
    a: "Founders who already have customers and a small team, but are still the person everything waits for. If you haven’t launched your business yet, the free Launch Readiness Test is a better first step.",
  },
  {
    q: "How much time does it take?",
    a: "About 15 minutes a day for 14 days, plus three live calls at 7pm Lagos time.",
  },
  {
    q: "What if I miss a day?",
    a: "Each task arrives by email and stays in your inbox, so you can catch up when you’re ready. Post DONE in the group when you do.",
  },
  {
    q: "What if it doesn’t work for me?",
    a: "Do Days 1 to 3. If it isn’t useful, email hello@shinasalako.com before your Day 4 email arrives and I’ll refund your ₦5,000 in full.",
  },
  {
    q: "How do I pay?",
    a: "Securely through Paystack, by card, bank transfer, USSD and other options. If you pay by transfer, the screen shows a Paystack account: that is normal, and the payment comes to me.",
  },
  {
    q: "When do I get access?",
    a: "Straight away. Your confirmation email has the workbook and the link to the members’ WhatsApp group. Day 1 arrives on Monday 11 January, or the morning after you join if you join later.",
  },
  {
    q: "Can I still join after 11 January?",
    a: "Yes, until Saturday 23 January. Join after the start and Day 1 arrives the next morning.",
  },
];

function JoinButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="#join"
      className={`inline-block text-center px-7 py-3.5 rounded-full text-sm font-semibold border-0 ${className}`}
      style={{ background: "var(--amber)", color: "#fff" }}
    >
      Join for ₦5,000 →
    </a>
  );
}

const label = "text-[11px] tracking-widest uppercase font-bold mb-3";

export default function EosChallengePage() {
  return (
    <main>
      {/* Hero */}
      <section className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "1100px" }} className="mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div>
            <p
              className="inline-block text-[11px] tracking-widest uppercase font-bold mb-5 px-3 py-1.5 rounded-full"
              style={{ color: "var(--amber)", border: "1px solid rgba(255,107,0,0.5)" }}
            >
              Starts Mon 11 January · Joining closes Sat 23 January
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl mb-4" style={{ color: "#fff" }}>
              In 14 days, stop being the person your business waits for.
            </h1>
            <p className="font-serif italic text-base md:text-lg mb-7" style={{ color: "var(--cream)" }}>
              The 14-Day Founder Systems Challenge. One task a day, about 15 minutes, to find what is holding your
              business back and fix the first part of it, with three live calls and a members&rsquo; group to keep you going.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-10">
              <JoinButton />
              <p className="text-sm" style={{ color: "var(--cream)" }}>
                Full refund after Day 3 if it isn&rsquo;t useful.{" "}
                <a href="#remind" style={{ color: "#e89456" }}>Not ready? Get a reminder</a>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="rounded-lg p-6 text-center"
                  style={{ background: "rgba(235,243,251,0.07)", border: "1px solid rgba(235,243,251,0.18)" }}
                >
                  <p className="text-[11px] tracking-widest uppercase font-bold mb-2" style={{ color: "var(--amber)" }}>
                    {d.label}
                  </p>
                  <p className="font-serif text-lg" style={{ color: "var(--cream)" }}>{d.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center gap-5">
            <Image
              src="/images/hero-speaking.jpg"
              alt="Shina Salako speaking to a room of founders"
              width={933}
              height={1400}
              priority
              className="rounded-lg w-full max-w-[360px] h-auto"
              style={{ boxShadow: "0 28px 58px -14px rgba(0,0,0,.5)" }}
            />
            <div className="grid grid-cols-3 gap-3 w-full max-w-[360px]">
              {proof.map((p) => (
                <div key={p.label} className="text-center">
                  <p className="font-serif text-xl" style={{ color: "var(--amber)" }}>{p.number}</p>
                  <p className="text-[11px] leading-snug" style={{ color: "var(--cream)" }}>{p.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sound familiar */}
      <section className="py-16 md:py-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "980px" }} className="mx-auto px-5 md:px-8">
          <p className={label} style={{ color: "var(--teal)" }}>Sound familiar?</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>
            You built the business. Now it can&rsquo;t move without you.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pains.map((p) => (
              <div key={p.title} className="rounded-lg p-6" style={{ background: "#fff", border: "1px solid var(--line)" }}>
                <p className="font-serif text-lg mb-2" style={{ color: "var(--navy)" }}>{p.title}</p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before and after */}
      <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "980px" }} className="mx-auto px-5 md:px-8">
          <p className={label} style={{ color: "var(--teal)" }}>What changes in 14 days</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>
            From the person everything waits for to a founder with a plan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg p-6" style={{ background: "var(--cream)" }}>
              <p className={label} style={{ color: "var(--muted)" }}>Today</p>
              <ul className="space-y-3">
                {before.map((b) => (
                  <li key={b} className="flex gap-3 text-sm md:text-base" style={{ color: "var(--ink-soft)" }}>
                    <span style={{ color: "var(--muted)" }}>✕</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg p-6" style={{ background: "var(--navy)" }}>
              <p className={label} style={{ color: "var(--amber)" }}>After Day 14</p>
              <ul className="space-y-3">
                {after.map((a) => (
                  <li key={a} className="flex gap-3 text-sm md:text-base" style={{ color: "var(--cream)" }}>
                    <span style={{ color: "var(--amber)" }}>✓</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What you do and get */}
      <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className={label} style={{ color: "var(--teal)" }}>What you will do</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>
            One small step a day, across the five systems of your business
          </h2>
          <ul className="space-y-3 mb-10">
            {outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-sm md:text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                <span style={{ color: "var(--amber)" }}>●</span>
                <span>{o}</span>
              </li>
            ))}
          </ul>
          <p className={label} style={{ color: "var(--teal)" }}>What you get</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {included.map((i) => (
              <div key={i.label} className="rounded-lg p-5" style={{ border: "1px solid var(--line)" }}>
                <p className="font-serif text-lg mb-1" style={{ color: "var(--navy)" }}>{i.label}</p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{i.desc}</p>
              </div>
            ))}
          </div>
          <Image
            src="/images/challenge/workbook-preview.jpg"
            alt="The challenge workbook: the cover and the Day 3 page"
            width={1400}
            height={962}
            className="rounded-lg w-full h-auto mb-10"
          />
          <div className="rounded-lg p-6 mb-6 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-5 items-center" style={{ background: "var(--cream)" }}>
            <Image
              src="/images/shina-smiling.jpg"
              alt="Shina Salako"
              width={1400}
              height={933}
              className="rounded-lg w-full h-auto object-cover"
            />
            <div>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-2" style={{ color: "var(--amber)" }}>
                Why I built this
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                I started with ₦30,000 and became the person my whole business waited on. Staff could not send an email
                without my yes. What changed things was not working harder. It was building the systems, one at a time.
                This challenge gives you the first steps I wish someone had shown me.
              </p>
            </div>
          </div>
          <div className="text-center mt-10">
            <JoinButton />
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="py-14 md:py-16" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "720px" }} className="mx-auto px-5 md:px-8 text-center">
          <p className={label} style={{ color: "var(--amber)" }}>My promise</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "#fff" }}>
            Do Days 1 to 3. If it isn&rsquo;t useful, get your ₦5,000 back.
          </h2>
          <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--cream)" }}>
            Email hello@shinasalako.com before your Day 4 email arrives and I&rsquo;ll refund you in full. You only stay
            if the first three days are worth it to you.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20" style={{ background: "#fff" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className={label} style={{ color: "var(--teal)" }}>Questions</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>
            Before you join
          </h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="rounded-lg p-5" style={{ border: "1px solid var(--line)" }}>
                <summary className="font-serif text-lg cursor-pointer" style={{ color: "var(--navy)" }}>{f.q}</summary>
                <p className="text-sm leading-relaxed mt-3" style={{ color: "var(--ink-soft)" }}>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="text-sm mt-6" style={{ color: "var(--muted)" }}>
            Not running a business yet?{" "}
            <Link href="/entrepreneur-os/ready" style={{ color: "var(--teal)" }}>Start with the free Launch Readiness Test</Link>.
          </p>
        </div>
      </section>

      {/* Join */}
      <section id="join" className="py-16 md:py-24" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "560px" }} className="mx-auto px-5 md:px-8">
          <p className={label} style={{ color: "var(--teal)" }}>Join</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>
            Start building the business that runs beyond you
          </h2>
          <p className="font-serif italic text-sm md:text-base mb-8" style={{ color: "var(--ink-soft)" }}>
            ₦5,000 for 14 days, less than ₦360 a day. Starts Monday 11 January. Join after that and you start the next
            morning. Full refund after Day 3 if it isn&rsquo;t useful.
          </p>
          <EosChallengeRegister />
          <div id="remind" className="mt-10">
            <ChallengeReminder />
          </div>
        </div>
      </section>
    </main>
  );
}
