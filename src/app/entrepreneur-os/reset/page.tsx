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

export default function EosResetPage() {
  return (
    <main>
      <section className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
            Reset 3.0 · Registration now open
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl mb-4" style={{ color: "#fff" }}>
            Put your dream to the test.
          </h1>
          <p className="font-serif italic text-base md:text-lg mb-10" style={{ color: "var(--cream)" }}>
            One day for founders and dreamers who are ready to build. Bring the dream. Leave with the systems to carry it.
          </p>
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

      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "560px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
            Register
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>
            Reserve your seat
          </h2>
          <p className="font-serif italic text-sm md:text-base mb-8" style={{ color: "var(--ink-soft)" }}>
            80 seats only. Pay once on this page and your seat is confirmed by email straight away. We&rsquo;ll email every registered guest the venue as soon as it&rsquo;s confirmed. Your confirmation email includes Be a Magnet too.
          </p>
          <EosResetRegister />
        </div>
      </section>
    </main>
  );
}
