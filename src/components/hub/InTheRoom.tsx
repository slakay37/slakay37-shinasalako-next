import Link from "next/link";
import Image from "next/image";

const photos = [
  { src: "/images/speaking/executive-retreat.jpg", alt: "Shina Salako facilitating an executive leadership retreat", w: 1600, h: 1200, pos: "40% 35%" },
  { src: "/images/speaking/edge-speaking.jpg", alt: "Shina Salako leading a workforce capacity session", w: 1600, h: 917, pos: "60% 30%" },
  { src: "/images/speaking-mic.jpg", alt: "Shina Salako speaking", w: 800, h: 1200, pos: "50% 30%" },
];

export default function InTheRoom() {
  return (
    <section className="py-12 md:py-16" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
      <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-end mb-6 md:mb-8">
          <div>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
              In the room
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-0" style={{ color: "var(--navy)" }}>
              In the room with teams who want to work better.
            </h2>
          </div>
          <div>
            <p className="text-sm md:text-base leading-relaxed mb-5" style={{ color: "var(--ink-soft)" }}>
              Keynotes, workshops and management retreats, built on the same systems as the book: clear priorities,
              clear KPIs and accountability that reaches every desk.
            </p>
            <Link
              href="/entrepreneur-os/coaching"
              className="inline-block text-center px-6 py-3 rounded-full text-sm font-semibold"
              style={{ background: "transparent", color: "var(--navy)", border: "1.5px solid var(--navy)" }}
            >
              Bring Shina to your team →
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mb-2 sm:mb-3">
          {photos.map((p, i) => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              className={`rounded-lg w-full aspect-[4/3] object-cover ${i === 2 ? "hidden sm:block" : ""}`}
              style={{ objectPosition: p.pos }}
              sizes="(min-width: 768px) 280px, 50vw"
            />
          ))}
        </div>
        <Image
          src="/images/speaking/team-group.jpg"
          alt="Shina Salako with participants after a workforce capacity session"
          width={1800}
          height={452}
          className="rounded-lg w-full h-auto"
          sizes="(min-width: 1140px) 1080px, 100vw"
        />
      </div>
    </section>
  );
}
