import { buildMetadata } from "@/lib/metadata";
import EosClarityBooking from "@/components/eos/EosClarityBooking";

export const metadata = buildMetadata({
  title: "CLARITY Call",
  description:
    "A 45-minute one-to-one call with Shina Salako to find which of your five operating systems is holding the business back, and what to fix first. ₦25,000.",
  path: "/entrepreneur-os/clarity",
});

const steps = [
  {
    label: "Before the call",
    desc: "Take the 12-minute Founder Diagnostic so we start from your weakest system, not from guesswork.",
  },
  {
    label: "On the call",
    desc: "45 minutes, one-to-one. We look at where the business is stuck and agree the one thing to fix first.",
  },
  {
    label: "After the call",
    desc: "You leave with a clear next step for the next 30 days. If you join Beyond You within 21 days, the fee counts towards it.",
  },
];

const pains = [
  "You are busy every day, but you can't say which part of the business is really holding it back.",
  "You keep fixing whatever is loudest this week, and the same problems come back.",
  "You want a second pair of eyes from someone who has built a business, not more videos to watch.",
];

const faqs = [
  {
    q: "Who is the call with?",
    a: "With Shina Salako, one-to-one, for 45 minutes.",
  },
  {
    q: "What do I need to do before the call?",
    a: "Take the free Founder Diagnostic. It takes about 12 minutes, and we start the call from your weakest system.",
  },
  {
    q: "How do I book a time?",
    a: "Pay on this page and tell us the times that suit you. Within one working day of payment we confirm your call time by WhatsApp and email.",
  },
  {
    q: "What do I leave with?",
    a: "The one system to fix first, and a clear next step for the next 30 days.",
  },
  {
    q: "What if I can't make the call?",
    a: "Full refund if you cancel at least 24 hours before your call. You can also move your call once at no cost. Email hello@shinasalako.com.",
  },
  {
    q: "Does the fee count towards Beyond You?",
    a: "Yes. If you join Beyond You within 21 days of your call, the ₦25,000 comes off the Beyond You fee. Pay with the same email and it is applied automatically.",
  },
];

export default async function EosClarityPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const focus = (await searchParams).focus;
  const initialFocus = typeof focus === "string" ? focus : "";

  return (
    <main>
      <section className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
            CLARITY Call · 45 minutes · ₦25,000
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl mb-4" style={{ color: "#fff" }}>
            Know what is holding your business back, and what to fix first.
          </h1>
          <p className="font-serif italic text-base md:text-lg mb-8" style={{ color: "var(--cream)" }}>
            You work hard every day. In one conversation we find the system that is leaking, so your next 30 days
            of effort go into the right work.
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a href="#book" className="text-base px-7 py-3.5 rounded-full font-semibold" style={{ background: "var(--amber)", color: "#fff" }}>
              Book your call for ₦25,000
            </a>
            <span className="text-sm" style={{ color: "rgba(235,243,251,0.8)" }}>
              Full refund if you cancel at least 24 hours before your call.
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {steps.map((s) => (
              <div
                key={s.label}
                className="rounded-lg p-6"
                style={{ background: "rgba(235,243,251,0.07)", border: "1px solid rgba(235,243,251,0.18)" }}
              >
                <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
                  {s.label}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(235,243,251,0.9)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Sound familiar?</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>
            Working hard is not the problem. Knowing where to work is.
          </h2>
          <div className="space-y-4">
            {pains.map((p) => (
              <div key={p} className="rounded-lg p-5 flex gap-4" style={{ background: "#fff", border: "1px solid var(--line)" }}>
                <span className="mt-2 h-2 w-2 rounded-full shrink-0" style={{ background: "var(--amber)" }} />
                <p className="text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Questions</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-6" style={{ color: "var(--navy)" }}>Before you book</h2>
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

      <section id="book" className="py-16 md:py-24 scroll-mt-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "620px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            Book your call
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>
            Find the one thing to fix first
          </h2>
          <p className="font-serif italic text-sm md:text-base mb-8" style={{ color: "var(--ink-soft)" }}>
            Pay, then tell us when suits you. Within one working day of payment we confirm your call time by WhatsApp and email.
          </p>
          <EosClarityBooking initialFocus={initialFocus} />
        </div>
      </section>
    </main>
  );
}
