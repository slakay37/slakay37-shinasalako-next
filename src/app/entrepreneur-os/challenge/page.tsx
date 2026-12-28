import Image from "next/image";
import { buildMetadata } from "@/lib/metadata";
import EosChallengeRegister from "@/components/eos/EosChallengeRegister";

export const metadata = buildMetadata({
  title: "14-Day Founder Systems Challenge",
  description:
    "14 days to find what is holding your business back, and fix the first part of it. One task a day, three live Zoom calls and a members' WhatsApp group, from Monday 11 January 2027. ₦5,000.",
  path: "/entrepreneur-os/challenge",
});

const details = [
  { label: "Starts", value: "Mon 11 January" },
  { label: "Each day", value: "About 15 minutes" },
  { label: "Length", value: "14 days" },
  { label: "Fee", value: "₦5,000" },
];

const included = [
  { label: "14 morning emails", desc: "One task a day, about 15 minutes, with a real example from my own business." },
  { label: "The challenge workbook", desc: "A page for every day and your one-page plan at the end." },
  { label: "Three live calls on Zoom", desc: "Kick-off on Sunday 10 January, a Q&A on Monday 18 January and a wrap-up on Sunday 24 January, all at 7pm Lagos time." },
  { label: "A members' WhatsApp group", desc: "Post DONE each day, see others moving, and get a voice note from me on the harder days." },
];

const outcomes = [
  "Find which of your five systems is leaking, using the Founder Diagnostic",
  "See where your time really goes, and the decisions only you are making",
  "Describe your best customer in one sentence and find where they come from",
  "Know your real margin and your cash for the next 30 days",
  "Write your first SOP and hand one task to someone else",
  "Finish with a one-page plan for what to fix first",
];

export default function EosChallengePage() {
  return (
    <main>
      <section className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "1100px" }} className="mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div>
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
            14-Day Founder Systems Challenge
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl mb-4" style={{ color: "#fff" }}>
            14 days to find what is holding your business back, and fix the first part of it.
          </h1>
          <p className="font-serif italic text-base md:text-lg mb-7" style={{ color: "var(--cream)" }}>
            A challenge for founders who are still the person everything waits for. One task a day, about 15 minutes,
            with three live calls and a members&rsquo; group to keep you going. Starts Monday 11 January.
          </p>
          <a
            href="#join"
            className="inline-block text-center px-7 py-3.5 rounded-full text-sm font-semibold border-0 mb-10"
            style={{ background: "var(--amber)", color: "#fff" }}
          >
            Join for ₦5,000 →
          </a>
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
          <div className="flex justify-center">
            <Image
              src="/images/hero-speaking.jpg"
              alt="Shina Salako speaking to a room of founders"
              width={933}
              height={1400}
              priority
              className="rounded-lg w-full max-w-[360px] h-auto"
              style={{ boxShadow: "0 28px 58px -14px rgba(0,0,0,.5)" }}
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            What you will do
          </p>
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
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            What you get
          </p>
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
          <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            <strong style={{ color: "var(--navy)" }}>Who it is for:</strong> founders who already have customers and a
            small team. If you have not started yet, the Founder Diagnostic is a better first step.
          </p>
          <div className="text-center mt-10">
            <a
              href="#join"
              className="inline-block px-7 py-3.5 rounded-full text-sm font-semibold"
              style={{ background: "var(--amber)", color: "#fff" }}
            >
              Join for ₦5,000 →
            </a>
          </div>
        </div>
      </section>

      <section id="join" className="py-16 md:py-24" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "560px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            Join
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>
            Join the challenge for ₦5,000
          </h2>
          <p className="font-serif italic text-sm md:text-base mb-8" style={{ color: "var(--ink-soft)" }}>
            Starts Monday 11 January. Join after that and you start the next morning.
          </p>
          <EosChallengeRegister />
        </div>
      </section>
    </main>
  );
}
