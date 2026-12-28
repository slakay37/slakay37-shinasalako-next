import { resetVenueText } from "@/lib/data/reset";
import { buildMetadata } from "@/lib/metadata";
import Image from "next/image";
import EosResetRegister from "@/components/eos/EosResetRegister";
import EosResetNotify from "@/components/eos/EosResetNotify";

export const metadata = buildMetadata({
  title: "Reset 3.0: Put Your Dream to the Test",
  description:
    "Reset 3.0 with Shina Salako. Saturday 30 January 2027, 9am to 3pm. A one-day programme for founders and dreamers ready to build, and the launch of The Entrepreneur Operating System. Tickets ₦50,000.",
  path: "/entrepreneur-os/reset",
});

const details = [
  { label: "Date", value: "Saturday 30 January 2027" },
  { label: "Time", value: "9am to 3pm" },
  { label: "Venue", value: resetVenueText() ?? "To be announced" },
  { label: "Ticket", value: "₦50,000" },
];

const day = [
  {
    label: "Test the dream",
    desc: "The day is built on the ten questions from John C. Maxwell's Put Your Dream to the Test. You'll find out whether your dream is clear, owned and ready to build.",
  },
  {
    label: "Build the system",
    desc: "A dream needs systems to carry it. Shina shows how the five operating systems of a business turn a dream into a business that works beyond you.",
  },
  {
    label: "Leave with a next step",
    desc: "Sessions from Shina and guest speakers, and the launch of The Entrepreneur Operating System. You leave knowing what to work on first.",
  },
];

const pains = [
  "You have carried the dream for years, but you are not sure it is clear enough to build on.",
  "Every week goes to keeping things running, and the big plan keeps moving to next month.",
  "You know you need systems, but you don't know which one to start with.",
];

const faqs = [
  {
    q: "Who is Reset 3.0 for?",
    a: "Founders who already run a business and dreamers who are ready to start one. If you want your dream tested honestly and a clear next step, it is for you.",
  },
  {
    q: "Where is it?",
    a: `${resetVenueText() ?? "In Lagos. The venue will be confirmed soon"}. Every registered guest gets the venue by email.`,
  },
  {
    q: "What if I can't come after paying?",
    a: "Full refund if you cancel 14 or more days before the event, 50% if you cancel 7 to 13 days before, and no refund within 7 days. You can pass your seat to someone else at any time.",
  },
  {
    q: "Does my ticket count towards Beyond You?",
    a: "Yes. What you paid for your ticket counts towards Beyond You if you join by 13 February. Pay with the same email and it is applied automatically.",
  },
  {
    q: "How do I pay?",
    a: "Online on this page by card, bank transfer or USSD. Your seat is confirmed by email as soon as the payment goes through.",
  },
];

export default function EosResetPage() {
  return (
    <main>
      <section className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
            Reset 3.0 · Saturday 30 January · 80 seats only
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl mb-4" style={{ color: "#fff" }}>
            Put your dream to the test.
          </h1>
          <p className="font-serif italic text-base md:text-lg mb-8" style={{ color: "var(--cream)" }}>
            One day for founders and dreamers who are ready to build. Bring the dream. Leave with the systems to carry it.
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-5">
            <a
              href="#register"
              className="text-base px-7 py-3.5 rounded-full font-semibold"
              style={{ background: "var(--amber)", color: "#fff" }}
            >
              Reserve your seat for ₦50,000
            </a>
            <span className="text-sm" style={{ color: "rgba(235,243,251,0.8)" }}>
              Full refund if you cancel 14 or more days before the day.
            </span>
          </div>
          <div className="rounded-lg px-5 py-4 mb-10 flex gap-3 items-start" style={{ background: "rgba(255,107,0,0.12)", border: "1px solid rgba(255,107,0,0.45)" }}>
            <span className="text-[11px] tracking-widest uppercase font-bold pt-0.5 shrink-0" style={{ color: "var(--amber)" }}>Included</span>
            <span className="text-sm" style={{ color: "var(--cream)" }}>
              Every seat comes with <strong style={{ color: "#fff" }}>the Founder&rsquo;s Desk Kit</strong>: 41 one-page sheets to plan your business and
              your week, plus <strong style={{ color: "#fff" }}>Where My Week Really Goes</strong>, a time audit spreadsheet that shows how many hours you could hand over. Both come with your confirmation email. We&rsquo;ll use two of the sheets on the day.
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
      </section>

      <section className="py-16 md:py-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            Sound familiar?
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>
            The dream is real. The plan to carry it isn&rsquo;t there yet.
          </h2>
          <div className="space-y-4">
            {pains.map((p) => (
              <div key={p} className="rounded-lg p-5 flex gap-4" style={{ background: "#fff", border: "1px solid var(--line)" }}>
                <span className="mt-2 h-2 w-2 rounded-full shrink-0" style={{ background: "var(--amber)" }} />
                <p className="text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>{p}</p>
              </div>
            ))}
          </div>
          <p className="font-serif italic text-base md:text-lg mt-8" style={{ color: "var(--navy)" }}>
            Reset 3.0 is one day to test the dream and leave knowing what to build first.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "1000px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            The day
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>
            What happens at Reset 3.0
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {day.map((d) => (
              <div key={d.label} className="rounded-lg p-6" style={{ background: "var(--cream)" }}>
                <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
                  {d.label}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "1000px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            Last year at RESET
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>
            This is the third Reset. Here is the last one.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Image src="/images/reset/shina-on-stage.jpg" alt="Shina Salako speaking at RESET 2025" width={1200} height={864} className="rounded-lg w-full aspect-[4/3] object-cover" />
            <Image src="/images/reset/fireside-chat.jpg" alt="The RESET 2025 fireside chat" width={1200} height={672} className="rounded-lg w-full aspect-[4/3] object-cover" />
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            Shina on stage and the fireside chat at RESET 2025. The lessons from that day became the free eBook below.
          </p>
        </div>
      </section>

      <section id="ebook" className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "1000px" }} className="mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center">
              <Image
                src="/images/be-a-magnet-cover.jpg"
                alt="Be a Magnet: Lessons from RESET Conference 2025 eBook cover"
                width={300}
                height={450}
                className="rounded-md"
                style={{ boxShadow: "0 28px 58px -14px rgba(0,0,0,.5)" }}
              />
            </div>
            <div>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
                Free eBook · RESET 2025
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "#fff" }}>
                Be a Magnet: become the person opportunities look for
              </h2>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(235,243,251,0.85)" }}>
                Last year&rsquo;s RESET in one book: four talks and a fireside chat from Coach Shina Salako, Folashade
                Aderoju, Dr Yemi Ogundipe and Olabanji Abiola, with a 30-day RESET plan at the end. Read it free, and
                get a feel for the day before you book your seat.
              </p>
              <div className="rounded-lg p-6" style={{ background: "#fff" }}>
                <EosResetNotify />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            Questions
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-6" style={{ color: "var(--navy)" }}>
            Before you book
          </h2>
          <div className="divide-y" style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            {faqs.map((f) => (
              <details key={f.q} className="py-4 group">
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

      <section id="register" className="py-16 md:py-24 scroll-mt-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "560px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            Register
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>
            Bring the dream. Leave with the plan to carry it.
          </h2>
          <p className="font-serif italic text-sm md:text-base mb-8" style={{ color: "var(--ink-soft)" }}>
            80 seats only. Pay once on this page and your seat is confirmed by email straight away. We&rsquo;ll email every registered guest the venue as soon as it&rsquo;s confirmed. Your confirmation email includes Be a Magnet, the Founder&rsquo;s Desk Kit and the time audit spreadsheet too.
          </p>
          <EosResetRegister />
        </div>
      </section>
    </main>
  );
}
