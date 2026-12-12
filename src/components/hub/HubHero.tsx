import Link from "next/link";
import Image from "next/image";

export default function HubHero() {
  return (
    <header className="py-10 md:py-14 overflow-hidden" style={{ background: "var(--navy)", color: "#fff" }}>
      <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-14 items-center">
          <div>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-4" style={{ color: "var(--amber)" }}>
              Founder · Author · Maxwell Leadership coach
            </p>
            <h1
              className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-tight mb-5"
              style={{ color: "#fff" }}
            >
              Build a business that works beyond you.
            </h1>
            <p className="font-serif italic text-base sm:text-lg md:text-xl mb-7" style={{ color: "var(--cream)", maxWidth: "560px" }}>
              I started with ₦30,000 in 2009 and became the bottleneck in my own business. Today I help founders find
              the one system holding them back, and fix it.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
              <Link
                href="/entrepreneur-os/diagnostic"
                className="inline-block text-center px-7 py-3.5 rounded-full text-sm font-semibold border-0"
                style={{ background: "var(--amber)", color: "#fff" }}
              >
                Take the free Founder Diagnostic →
              </Link>
              <Link
                href="/entrepreneur-os/reset"
                className="inline-block text-center px-7 py-3.5 rounded-full text-sm font-semibold"
                style={{ background: "transparent", color: "#fff", border: "1.5px solid rgba(235,243,251,0.6)" }}
              >
                Reset 3.0 · 30 January
              </Link>
            </div>
            <p className="text-xs" style={{ color: "rgba(235,243,251,0.7)" }}>
              12 minutes · free · your result lands in your inbox
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[290px] md:max-w-[420px]">
            <Image
              src="/images/hero-speaking.jpg"
              alt="Shina Salako speaking to founders"
              width={933}
              height={1400}
              priority
              className="rounded-xl w-full aspect-[5/6] object-cover" style={{ objectPosition: "50% 22%", boxShadow: "0 30px 60px -20px rgba(0,0,0,.55)" }}
            />
            <Link
              href="/entrepreneur-os/book"
              className="absolute border-0 left-3 md:-left-7 -bottom-6"
              style={{ width: "34%" }}
              aria-label="The Entrepreneur Operating System book"
            >
              <Image
                src="/images/cover-eos.jpg"
                alt="The Entrepreneur Operating System book cover"
                width={600}
                height={900}
                className="rounded-md w-full h-auto"
                style={{ boxShadow: "0 18px 40px -10px rgba(0,0,0,.6)", border: "3px solid #fff" }}
              />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
