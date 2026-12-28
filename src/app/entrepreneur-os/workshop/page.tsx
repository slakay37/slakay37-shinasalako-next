import { buildMetadata } from "@/lib/metadata";
import EosWorkshopBooking from "@/components/eos/EosWorkshopBooking";
import { WORKSHOP, workshopPains, workshopBeforeAfter, workshopIncludes, workshopFaq } from "@/lib/data/workshop";

export const metadata = {
  ...buildMetadata({
    title: "The Workshop: your 90-day fix plan in half a day",
    description:
      "A half-day Entrepreneur OS workshop in Lagos with Shina Salako. Walk in with the problem holding your business back. Walk out with a written 90-day fix plan.",
    path: "/entrepreneur-os/workshop",
  }),
  // Kept out of search until a date is set.
  ...(WORKSHOP.date ? {} : { robots: { index: false, follow: false } }),
};

const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
const TBC = "To be confirmed";

export default function EosWorkshopPage() {
  const details = [
    { label: "Date", value: WORKSHOP.date ?? TBC },
    { label: "Time", value: WORKSHOP.time ?? "Half a day" },
    { label: "Venue", value: WORKSHOP.venue ?? "Lagos" },
    { label: "Seat", value: naira(WORKSHOP.priceFull) },
  ];
  const badge = [
    "The Entrepreneur OS workshop",
    WORKSHOP.date ?? "Date to be confirmed",
    `${WORKSHOP.seats} seats only`,
  ].join(" · ");

  return (
    <main>
      <section className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>{badge}</p>
          <h1 className="font-serif text-3xl sm:text-5xl mb-4" style={{ color: "#fff" }}>
            Leave with a written 90-day plan for your business.
          </h1>
          <p className="font-serif italic text-base md:text-lg mb-8" style={{ color: "var(--cream)" }}>
            Half a day in a room with up to {WORKSHOP.seats} founders. Walk in with the problem holding your business back.
            Walk out knowing exactly what to fix first, and how.
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a href="#book" className="text-base px-7 py-3.5 rounded-full font-semibold" style={{ background: "var(--amber)", color: "#fff" }}>
              Book your seat for {naira(WORKSHOP.priceFull)}
            </a>
            <span className="text-sm" style={{ color: "rgba(235,243,251,0.8)" }}>
              Or two payments of {naira(WORKSHOP.priceInstalment)}. Full refund 14 or more days before.
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {details.map((d) => (
              <div key={d.label} className="rounded-lg p-5 text-center" style={{ background: "rgba(235,243,251,0.07)", border: "1px solid rgba(235,243,251,0.18)" }}>
                <p className="text-[11px] tracking-widest uppercase font-bold mb-2" style={{ color: "var(--amber)" }}>{d.label}</p>
                <p className="font-serif text-lg" style={{ color: "var(--cream)" }}>{d.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Sound familiar?</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>
            You know something needs fixing. You never get the time to plan it.
          </h2>
          <div className="space-y-4">
            {workshopPains.map((p) => (
              <div key={p} className="rounded-lg p-5 flex gap-4" style={{ background: "#fff", border: "1px solid var(--line)" }}>
                <span className="mt-2 h-2 w-2 rounded-full shrink-0" style={{ background: "var(--amber)" }} />
                <p className="text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "1000px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Before and after</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>What changes in half a day</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {([["Walking in", workshopBeforeAfter.before, "var(--line)"], ["Walking out", workshopBeforeAfter.after, "var(--teal)"]] as const).map(([label, items, color]) => (
              <div key={label} className="rounded-lg p-6" style={{ border: `2px solid ${color}` }}>
                <p className="text-[11px] tracking-widest uppercase font-bold mb-4" style={{ color: "var(--navy)" }}>{label}</p>
                <ul className="space-y-3">
                  {items.map((i) => (
                    <li key={i} className="flex gap-3 text-sm md:text-base" style={{ color: "var(--ink-soft)" }}>
                      <span className="mt-2 h-2 w-2 flex-none rounded-full" style={{ background: color }} />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="font-serif text-xl mb-4" style={{ color: "var(--navy)" }}>What you get</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {workshopIncludes.map((i) => (
              <li key={i} className="rounded-lg p-4 flex gap-3 text-sm" style={{ background: "var(--cream)", color: "var(--navy)" }}>
                <span className="mt-1.5 h-2 w-2 flex-none rounded-full" style={{ background: "var(--amber)" }} />
                {i}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <div className="rounded-lg p-6" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-2" style={{ color: "var(--amber)" }}>My promise</p>
            <p className="font-serif text-lg leading-relaxed" style={{ color: "var(--navy)" }}>
              If plans change, cancel 14 or more days before the workshop for a full refund, or pass your seat to someone
              on your team at any time.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Questions</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-6" style={{ color: "var(--navy)" }}>Before you book</h2>
          <div className="divide-y" style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            {workshopFaq.map((f) => (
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
        <div style={{ maxWidth: "680px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Book your seat</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>
            Walk out with your 90-day plan
          </h2>
          <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
            {WORKSHOP.seats} seats only{WORKSHOP.bookingCloses ? `. Booking closes ${WORKSHOP.bookingCloses}` : ""}. Secure payment by Paystack:
            card, bank transfer or USSD.
          </p>
          {WORKSHOP.date ? (
            <EosWorkshopBooking />
          ) : (
            <p className="rounded-lg p-6 text-center text-sm" style={{ background: "#fff", border: "1px solid var(--line)", color: "var(--ink-soft)" }}>
              Booking opens when the date is confirmed.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
