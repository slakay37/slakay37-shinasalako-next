import Link from "next/link";
import Image from "next/image";

const photos = [
  { src: "/images/reset/shina-on-stage.jpg", alt: "Shina Salako speaking at RESET 2025", w: 1200, h: 864 },
  { src: "/images/reset/fireside-chat.jpg", alt: "The RESET 2025 fireside chat", w: 1200, h: 672 },
  { src: "/images/reset/the-room.jpg", alt: "The room at RESET 2025", w: 1200, h: 672 },
  { src: "/images/reset/reset-2025-group.jpg", alt: "Attendees at RESET 2025", w: 1200, h: 672 },
];

export default function ResetStrip() {
  return (
    <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
      <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end mb-8">
          <div>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
              RESET Conference
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-3" style={{ color: "var(--navy)" }}>
              Last year we pressed reset together. This year, put your dream to the test.
            </h2>
          </div>
          <div>
            <p className="text-sm md:text-base leading-relaxed mb-5" style={{ color: "var(--ink-soft)" }}>
              Reset 3.0 is on Saturday 30 January 2027, 9am to 3pm. One day for founders and dreamers who are ready
              to build, and the launch of The Entrepreneur Operating System. 80 seats.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/entrepreneur-os/reset"
                className="inline-block text-center px-6 py-3 rounded-full text-sm font-semibold border-0"
                style={{ background: "var(--navy)", color: "#fff" }}
              >
                Reserve your seat · ₦50,000
              </Link>
              <Link
                href="/entrepreneur-os/reset#ebook"
                className="inline-block text-center px-6 py-3 rounded-full text-sm font-semibold"
                style={{ background: "transparent", color: "var(--navy)", border: "1.5px solid var(--navy)" }}
              >
                Free RESET 2025 eBook
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {photos.map((p) => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              className="rounded-lg w-full aspect-[4/3] object-cover"
              sizes="(min-width: 768px) 280px, 50vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
