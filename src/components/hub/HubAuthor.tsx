import Image from "next/image";
import Link from "next/link";
import { hubCredentials } from "@/lib/data/hub";

export default function HubAuthor() {
  return (
    <section
      id="about"
      className="py-12 md:py-16"
      style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}
    >
      <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

          {/* Photo */}
          <div
            className="relative rounded-lg overflow-hidden w-full max-w-xs mx-auto md:max-w-none md:mx-0"
            style={{ aspectRatio: "1/1.15" }}
          >
            <Image
              src="/images/shina-smiling.jpg"
              alt="Shina Salako"
              fill
              className="object-cover"
              style={{ objectPosition: "55% 40%" }}
              sizes="(max-width: 768px) 280px, 420px"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
              The author
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-2" style={{ color: "var(--navy)" }}>
              Shina Salako
            </h2>
            <p className="font-serif italic text-sm md:text-base mb-6" style={{ color: "var(--ink-soft)" }}>
              Author · Founder, SALCOMMS · Maxwell Leadership certified coach
            </p>

            <div className="space-y-4 mb-6">
              <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                In 2009, Shina Salako was a secondary-school chemistry teacher. A speaker at a
                workshop challenged the room to start something. His neighbour believed in him enough
                to give him ₦30,000, and with it he began selling bulk SMS to schools, churches and
                businesses. That first step grew into
                SALCOMMS, the company he leads today.
              </p>
              <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                Along the way he made the mistake many founders make: he became the bottleneck,
                an employee in his own business. Building the systems that changed that is what
                The Entrepreneur Operating System is about, and it is the work he now does with
                founders through coaching, workshops and the RESET conference.
              </p>
            </div>

            <div
              className="grid grid-cols-2 gap-5 pt-5 mt-5"
              style={{ borderTop: "1px solid var(--line)" }}
            >
              {hubCredentials.map((cred) => (
                <div key={cred.value}>
                  <strong className="block text-sm font-bold mb-0.5" style={{ color: "var(--navy)" }}>
                    {cred.value}
                  </strong>
                  <span className="text-xs" style={{ color: "var(--muted)" }}>
                    {cred.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-6">
              <Link href="/entrepreneur-os/about" className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                Read the full story →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
