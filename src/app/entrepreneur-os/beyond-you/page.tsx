import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import BeyondYouRegister from "@/components/eos/BeyondYouRegister";
import BeyondYouTeamRegister from "@/components/eos/BeyondYouTeamRegister";
import { getProduct } from "@/lib/registry";
import { RESET_CREDIT } from "@/lib/beyond-you-credit";
import {
  BEYOND_YOU_PRICE,
  CLARITY_CREDIT,
  NEXT_COHORT,
  beyondYouDays,
  beyondYouFor,
  beyondYouBonuses,
  beyondYouIncludes,
  FIRST_EVENING_PROMISE,
  beyondYouNotFor,
  beyondYouLeader,
  beyondYouOutcomes,
  beyondYouFaq,
} from "@/lib/data/beyond-you";

export const metadata = buildMetadata({
  title: "Beyond You: three evenings, five systems",
  description:
    "Beyond You with Shina Salako. Three live evenings working on the five systems of The Entrepreneur Operating System, so you move from the founder who does everything to a structured CEO. Live online, 7pm to 9pm, 11 to 13 March 2027. ₦150,000.",
  path: "/entrepreneur-os/beyond-you",
});

const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

const pains = [
  "Staff wait for your yes before they act, so nothing moves when you are busy or away.",
  "You would hand more over, but you worry about being cheated or let down.",
  "Every week goes to keeping things running, and growing the business keeps moving to next month.",
];

const joinSteps = [
  {
    label: "1. Check it fits",
    desc: "Read who it's for above. Not sure? Book a CLARITY call first, and the fee counts towards your place.",
  },
  { label: "2. Reserve your place", desc: "Fill in the form below and pay securely. Your place is confirmed by email straight away." },
  { label: "3. Get ready", desc: "Take the Founder Diagnostic. We send the joining link and timetable before the first evening." },
];

export default function BeyondYouPage() {
  const details = [
    { label: "Dates", value: NEXT_COHORT.dates ?? "Next cohort to be announced" },
    { label: "Format", value: NEXT_COHORT.format ?? "Three live sessions" },
    { label: "Investment", value: naira(BEYOND_YOU_PRICE) },
    NEXT_COHORT.seats
      ? { label: "Seats", value: `${NEXT_COHORT.seats} founders` }
      : { label: "Time", value: "2 hours, 3 evenings" },
  ];

  return (
    <main>
      <section className="py-12 md:py-16" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "1080px" }} className="mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-12 items-center">
          <div>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
              Beyond You · 11–13 March 2027 · live online · joining closes 6pm, 11 March
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight mb-4" style={{ color: "#fff" }}>
              From the founder who does everything to a structured CEO.
            </h1>
            <p className="font-serif italic text-base md:text-lg mb-7" style={{ color: "var(--cream)" }}>
              Three live evenings working on the five systems of <span className="not-italic">The Entrepreneur Operating System</span>,
              with your own business on the table. You leave with written systems for how it runs.
            </p>
            <a
              href="#join"
              className="inline-block text-center px-7 py-3.5 rounded-full text-sm font-semibold border-0"
              style={{ background: "var(--amber)", color: "#fff" }}
            >
              Reserve your place →
            </a>
            <p className="text-sm mt-4" style={{ color: "rgba(235,243,251,0.85)" }}>
              Full refund if the first evening isn&rsquo;t for you.{" "}
              <span style={{ color: "rgba(235,243,251,0.65)" }}>Not sure it fits?</span>{" "}
              <Link href="/entrepreneur-os/clarity" className="underline" style={{ color: "#fff" }}>Start with a CLARITY call</Link>.
            </p>
          </div>
          <Image
            src="/images/speaking/executive-retreat.jpg"
            alt="Shina Salako working with business leaders around a table"
            width={1600}
            height={1200}
            priority
            className="rounded-xl w-full h-auto max-w-[420px] mx-auto"
            style={{ boxShadow: "0 30px 60px -20px rgba(0,0,0,.55)" }}
          />
        </div>
        <div style={{ maxWidth: "1080px" }} className="mx-auto px-5 md:px-8 mt-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {details.map((d) => (
              <div key={d.label} className="rounded-lg p-4" style={{ background: "rgba(235,243,251,0.07)", border: "1px solid rgba(235,243,251,0.18)" }}>
                <p className="text-[11px] tracking-widest uppercase font-bold mb-1" style={{ color: "var(--amber)" }}>{d.label}</p>
                <p className="text-sm font-semibold" style={{ color: "#fff" }}>{d.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="watch" className="py-12 md:py-16" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "960px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3 text-center" style={{ color: "var(--teal)" }}>Watch first</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-6 text-center" style={{ color: "var(--navy)" }}>
            Eight minutes on the five systems, and what we&rsquo;ll build together.
          </h2>
          <video
            className="hidden md:block w-full rounded-xl"
            style={{ boxShadow: "0 30px 60px -25px rgba(14,30,56,.45)", background: "var(--navy)" }}
            controls
            playsInline
            preload="none"
            poster="/videos/beyond-you-16x9.jpg"
          >
            <source src="/videos/beyond-you-16x9.mp4" type="video/mp4" />
          </video>
          <video
            className="md:hidden block w-full max-w-[360px] mx-auto rounded-xl"
            style={{ boxShadow: "0 30px 60px -25px rgba(14,30,56,.45)", background: "var(--navy)" }}
            controls
            playsInline
            preload="none"
            poster="/videos/beyond-you-9x16.jpg"
          >
            <source src="/videos/beyond-you-9x16.mp4" type="video/mp4" />
          </video>
          <div className="text-center mt-6">
            <a
              href="#join"
              className="inline-block px-7 py-3.5 rounded-full text-sm font-semibold"
              style={{ background: "var(--amber)", color: "#fff" }}
            >
              Reserve your place →
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Sound familiar?</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>
            You can&rsquo;t take a day off, because every call, payment and complaint still comes to you.
          </h2>
          <ul className="space-y-3 mb-6">
            {pains.map((p) => (
              <li key={p} className="rounded-lg p-4 flex gap-3 text-sm md:text-base" style={{ background: "var(--cream)", color: "var(--ink-soft)" }}>
                <span className="mt-2 h-2 w-2 flex-none rounded-full" style={{ background: "var(--amber)" }} />
                {p}
              </li>
            ))}
          </ul>
          <p className="text-sm md:text-base leading-relaxed mb-3" style={{ color: "var(--ink-soft)" }}>
            I know that place. In the early days of SALCOMMS I was the accountant, the marketer and the man driving the
            engineers to every installation. It worked until the bigger clients came, and I found out that a business
            built around one person can only grow as far as that person can stretch.
          </p>
          <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Beyond You is where we fix that together. The book shows you the five systems. These three evenings are where
            you build them for your own business, one system at a time, alongside other founders carrying the same
            weight, so you&rsquo;re not working it out on your own.
          </p>
          <div className="mt-6 pt-5" style={{ borderTop: "1px solid var(--line)" }}>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Who leads it</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {beyondYouLeader.map((i) => (
                <li key={i} className="flex gap-3 text-sm" style={{ color: "var(--navy)" }}>
                  <span className="mt-1.5 h-2 w-2 flex-none rounded-full" style={{ background: "var(--amber)" }} />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "1080px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>The three evenings</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-6" style={{ color: "var(--navy)" }}>Five systems, worked through in order</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {beyondYouDays.map((d) => (
              <div key={d.label} className="bg-white rounded-lg p-6" style={{ border: "1px solid var(--line)" }}>
                <p className="text-[11px] tracking-widest uppercase font-bold mb-2" style={{ color: "var(--amber)" }}>{d.label}</p>
                <h3 className="font-serif text-lg mb-2" style={{ color: "var(--navy)" }}>{d.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{d.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-lg p-6 md:p-8 mb-10" style={{ border: "2px solid var(--teal)" }}>
            <h3 className="font-serif text-xl mb-4" style={{ color: "var(--navy)" }}>By Saturday night you&rsquo;ll have</h3>
            <ul className="space-y-2.5">
              {beyondYouOutcomes.map((i) => (
                <li key={i} className="flex gap-3 text-sm md:text-base" style={{ color: "var(--ink-soft)" }}>
                  <span className="mt-2 h-2 w-2 flex-none rounded-full" style={{ background: "var(--teal)" }} />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-serif text-xl mb-3" style={{ color: "var(--navy)" }}>What you get</h3>
              <ul className="space-y-2.5">
                {beyondYouIncludes.map((i) => (
                  <li key={i} className="flex gap-3 text-sm md:text-base" style={{ color: "var(--ink-soft)" }}>
                    <span className="mt-2 h-2 w-2 flex-none rounded-full" style={{ background: "var(--amber)" }} />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl mb-3" style={{ color: "var(--navy)" }}>Who it&rsquo;s for</h3>
              <ul className="space-y-2.5 mb-5">
                {beyondYouFor.map((i) => (
                  <li key={i} className="flex gap-3 text-sm md:text-base" style={{ color: "var(--ink-soft)" }}>
                    <span className="mt-2 h-2 w-2 flex-none rounded-full" style={{ background: "var(--teal)" }} />
                    {i}
                  </li>
                ))}
              </ul>
              <h3 className="font-serif text-xl mb-3" style={{ color: "var(--navy)" }}>Not the right fit if</h3>
              <ul className="space-y-2.5">
                {beyondYouNotFor.map((i) => (
                  <li key={i} className="flex gap-3 text-sm md:text-base" style={{ color: "var(--ink-soft)" }}>
                    <span className="mt-2 h-2 w-2 flex-none rounded-full" style={{ background: "var(--line)" }} />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>The investment</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>
            {naira(BEYOND_YOU_PRICE)} for three evenings with your whole business on the table
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-3" style={{ color: "var(--ink-soft)" }}>
            Set it against another year of being the bottleneck: contracts you can&rsquo;t take on, staff who leave,
            and weeks you can&rsquo;t step away. Results depend on the work you put in, during the three evenings and afterwards.
          </p>
          <p className="text-sm md:text-base leading-relaxed mb-3" style={{ color: "var(--ink-soft)" }}>
            <strong style={{ color: "var(--navy)" }}>Already paid for a step?</strong> A Reset 3.0 ticket counts what you paid for it (up to {naira(RESET_CREDIT)}) towards
            Beyond You if you join by 13 February. A CLARITY call counts {naira(CLARITY_CREDIT)} if you join within 14 days of it. Pay
            with the same email and the larger credit is applied automatically.
          </p>
          <p className="text-sm md:text-base leading-relaxed mb-8" style={{ color: "var(--ink-soft)" }}>
            Want this one to one, over three months?{" "}
            <Link href="/entrepreneur-os/coaching" style={{ color: "var(--amber)" }}>See 1:1 Founder Coaching</Link>.
          </p>

          <div className="rounded-lg p-6 mb-8" style={{ background: "var(--cream)", border: "2px solid var(--amber)" }}>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-2" style={{ color: "var(--amber)" }}>My first-evening promise</p>
            <p className="font-serif text-lg leading-relaxed" style={{ color: "var(--navy)" }}>{FIRST_EVENING_PROMISE}</p>
          </div>

          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Included when you join</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {beyondYouBonuses.map((b) => (
              <div key={b.name} className="rounded-lg p-4" style={{ border: "1px solid var(--line)" }}>
                <p className="text-sm font-bold mb-1" style={{ color: "var(--navy)" }}>{b.name}</p>
                <p className="text-sm mb-1" style={{ color: "var(--ink-soft)" }}>{b.desc}</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>{b.worry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Questions</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-6" style={{ color: "var(--navy)" }}>Before you reserve your place</h2>
          <div className="space-y-3">
            {beyondYouFaq.map((f) => (
              <details key={f.q} className="rounded-lg p-4 group" style={{ border: "1px solid var(--line)" }}>
                <summary className="cursor-pointer text-sm md:text-base font-semibold" style={{ color: "var(--navy)" }}>{f.q}</summary>
                <p className="text-sm leading-relaxed mt-2" style={{ color: "var(--ink-soft)" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="join" className="py-12 md:py-16" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "640px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>How to join</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-5" style={{ color: "var(--navy)" }}>
            Build the business that runs beyond you
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            {joinSteps.map((s) => (
              <div key={s.label} className="bg-white rounded-lg p-4" style={{ border: "1px solid var(--line)" }}>
                <p className="text-sm font-bold mb-1" style={{ color: "var(--navy)" }}>{s.label}</p>
                <p className="text-xs leading-relaxed" style={{ color: "var(--ink-soft)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <BeyondYouRegister fullPrice={BEYOND_YOU_PRICE} dates={NEXT_COHORT.dates ?? ""} />

          <details id="team" className="mt-10 rounded-lg p-5" style={{ background: "#fff", border: "1px solid var(--line)" }}>
            <summary className="cursor-pointer font-semibold" style={{ color: "var(--navy)" }}>
              Bringing your manager or business partner? Team places are ₦{(getProduct("beyond-you-team-2027-03")?.amountNaira ?? 100000).toLocaleString("en-NG")}
            </summary>
            <p className="text-sm leading-relaxed mt-3 mb-5" style={{ color: "var(--ink-soft)" }}>
              Once the founder has booked, up to two people from the same business can join the same three evenings.
              Building the systems together is how they stick after Saturday.
            </p>
            <BeyondYouTeamRegister teamPrice={getProduct("beyond-you-team-2027-03")?.amountNaira ?? 100000} />
          </details>
        </div>
      </section>
    </main>
  );
}
