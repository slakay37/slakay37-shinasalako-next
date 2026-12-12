import Link from "next/link";
import Image from "next/image";

export default function ThreeBooks() {
  return (
    <section
      id="books"
      className="py-12 md:py-16"
      style={{ background: "var(--cream)", borderBottom: "1px solid var(--line)" }}
    >
      <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
        {/* Featured: the founder book */}
        <div className="grid grid-cols-1 md:grid-cols-[0.7fr_1.3fr] gap-7 md:gap-14 items-center mb-10">
          <Link href="/entrepreneur-os/book" className="flex justify-center border-0">
            <Image
              src="/images/cover-eos.jpg"
              alt="The Entrepreneur Operating System book cover"
              width={600}
              height={900}
              className="rounded-md w-full h-auto max-w-[190px] md:max-w-[280px]"
              style={{ boxShadow: "0 28px 58px -14px rgba(20,33,61,.45)" }}
            />
          </Link>
          <div>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
              The book for founders
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-4" style={{ color: "var(--navy)" }}>
              The Entrepreneur Operating System
            </h2>
            <p className="font-serif italic text-base md:text-lg mb-4" style={{ color: "var(--ink-soft)" }}>
              How to start, structure, grow and scale a business that works beyond you.
            </p>
            <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: "var(--ink-soft)" }}>
              Every business runs on five operating systems: Founder, Market, Model, Management and Momentum. When
              growth stalls, one of them is leaking. The book shows you how to find it and fix it, in 25 chapters
              written for the working founder.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/entrepreneur-os/book"
                className="inline-block text-center px-6 py-3 rounded-full text-sm font-semibold border-0"
                style={{ background: "var(--amber)", color: "#fff" }}
              >
                Get the book · ₦25,000
              </Link>
              <Link
                href="/entrepreneur-os/clarity"
                className="inline-block text-center px-6 py-3 rounded-full text-sm font-semibold"
                style={{ background: "transparent", color: "var(--navy)", border: "1.5px solid var(--navy)" }}
              >
                Book a CLARITY call
              </Link>
            </div>
          </div>
        </div>

        {/* Also by Shina */}
        <p className="text-[11px] tracking-widest uppercase font-bold mb-5" style={{ color: "var(--teal)" }}>
          Also by Shina
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Link
            href="/fleet"
            className="bg-white rounded-xl p-5 flex gap-5 items-center border-0"
            style={{ border: "1px solid var(--line)" }}
          >
            <Image
              src="/images/cover-fleet.jpg"
              alt="Telematics & Fleet Management book cover"
              width={600}
              height={900}
              className="rounded w-20 h-auto flex-shrink-0"
            />
            <div>
              <p className="text-[10px] tracking-widest uppercase font-bold mb-1" style={{ color: "var(--amber)" }}>
                For fleet leaders
              </p>
              <h3 className="font-serif text-lg mb-1" style={{ color: "var(--navy)" }}>Telematics &amp; Fleet Management</h3>
              <p className="text-sm mb-0" style={{ color: "var(--ink-soft)" }}>
                The operating playbook for fleet leaders, with a 10-minute fleet maturity assessment. →
              </p>
            </div>
          </Link>
          <Link
            href="/joseph-protocol"
            className="bg-white rounded-xl p-5 flex gap-5 items-center border-0"
            style={{ border: "1px solid var(--line)" }}
          >
            <div
              className="rounded w-20 flex-shrink-0 flex items-center justify-center text-center font-serif text-xs font-bold p-2"
              style={{ aspectRatio: "2 / 3", background: "var(--navy)", color: "var(--cream)" }}
            >
              The Joseph Protocol
            </div>
            <div>
              <p className="text-[10px] tracking-widest uppercase font-bold mb-1" style={{ color: "var(--navy)" }}>
                For the season you are in
              </p>
              <h3 className="font-serif text-lg mb-1" style={{ color: "var(--navy)" }}>The Joseph Protocol</h3>
              <p className="text-sm mb-0" style={{ color: "var(--ink-soft)" }}>
                For the builder in a long season, with a Find Your Phase quiz. →
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
