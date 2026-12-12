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
    desc: "You leave with a clear next step for the next 30 days. If you join Beyond You within 14 days, the fee counts towards it.",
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
            Know exactly what is holding your business back, and what to fix first.
          </h1>
          <p className="font-serif italic text-base md:text-lg mb-10" style={{ color: "var(--cream)" }}>
            You work hard every day. In one conversation we find the system that is leaking, so your next 30 days
            of effort go into the right work.
          </p>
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

      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "620px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            Book your call
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>
            Pay, then we fix the time with you
          </h2>
          <p className="font-serif italic text-sm md:text-base mb-8" style={{ color: "var(--ink-soft)" }}>
            Tell us when suits you. Within one working day of payment we confirm your call time by WhatsApp and email.
          </p>
          <EosClarityBooking initialFocus={initialFocus} />
        </div>
      </section>
    </main>
  );
}
