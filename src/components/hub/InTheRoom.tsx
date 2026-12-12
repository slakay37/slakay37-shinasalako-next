import Link from "next/link";
import Image from "next/image";

const photos = [
  { src: "/images/speaking/dont-take-my-word.jpg", alt: "Shina Salako facilitating a leadership retreat", w: 1200, h: 900, pos: "50% 30%" },
  { src: "/images/speaking/kpi-pyramid.jpg", alt: "Shina Salako teaching the KPI pyramid", w: 900, h: 1200, pos: "50% 25%" },
  { src: "/images/speaking/leadership-retreat.jpg", alt: "Shina Salako at a senior management retreat", w: 900, h: 1200, pos: "50% 30%" },
  { src: "/images/speaking/the-session.jpg", alt: "A leadership team in session with Shina Salako", w: 900, h: 1200, pos: "50% 45%" },
];

export default function InTheRoom() {
  return (
    <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
      <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end mb-8">
          <div>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
              In the room
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-0" style={{ color: "var(--navy)" }}>
              Working with leadership teams, not just talking to them.
            </h2>
          </div>
          <div>
            <p className="text-sm md:text-base leading-relaxed mb-5" style={{ color: "var(--ink-soft)" }}>
              Management retreats, team workshops and keynotes, built on the same systems as the book: clear KPIs,
              cost control and accountability that reaches every desk.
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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {photos.map((p) => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              className="rounded-lg w-full aspect-[4/5] object-cover"
              style={{ objectPosition: p.pos }}
              sizes="(min-width: 768px) 280px, 50vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
