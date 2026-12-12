import Link from "next/link";

export default function EosResetTeaser() {
  return (
    <section className="py-16 md:py-24" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
      <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
              Reset 3.0
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-4" style={{ color: "var(--navy)" }}>
              Put your dream to the test.
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-7" style={{ color: "var(--ink-soft)" }}>
              One day for founders and dreamers who are ready to build. Test the dream, see the five systems that
              carry it, and be there for the launch of The Entrepreneur Operating System.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/entrepreneur-os/reset"
                className="inline-block px-7 py-3.5 rounded-full text-sm font-semibold border-0 text-center"
                style={{ background: "var(--navy)", color: "#fff" }}
              >
                Register now →
              </Link>
              <Link
                href="/entrepreneur-os/clarity"
                className="inline-block px-7 py-3.5 rounded-full text-sm font-semibold text-center"
                style={{ background: "transparent", color: "var(--navy)", border: "1.5px solid var(--navy)" }}
              >
                Book a CLARITY call
              </Link>
            </div>
          </div>

          <div
            className="rounded-lg p-8 flex flex-col gap-6 justify-around text-center"
            style={{ background: "var(--navy)", color: "var(--cream)" }}
          >
            <div>
              <p className="text-[11px] tracking-widest uppercase font-semibold mb-2" style={{ color: "var(--amber)" }}>
                Save the date
              </p>
              <h3 className="font-serif text-5xl mb-1" style={{ color: "var(--cream)" }}>30 January</h3>
              <p className="font-serif italic" style={{ color: "var(--amber)" }}>2027 · 9am to 3pm</p>
            </div>
            <hr className="border-0 border-t w-4/5 mx-auto" style={{ borderColor: "rgba(255,255,255,0.2)" }} />
            <p className="text-sm" style={{ color: "rgba(235,243,251,0.75)" }}>
              Registration open · ₦50,000 per seat
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
