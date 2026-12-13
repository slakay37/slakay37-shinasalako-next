import Link from "next/link";
import NewsletterForm from "@/components/newsletter/NewsletterForm";

const points = [
  "A real story from building my own business",
  "The lesson in it, in plain words",
  "One thing to do in your business that week",
];

export default function HubNewsletter() {
  return (
    <section
      id="tuesday-letter"
      className="py-12 md:py-16"
      style={{ background: "var(--cream)", borderBottom: "1px solid var(--line)" }}
    >
      <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
              The Tuesday Letter
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-4" style={{ color: "var(--navy)" }}>
              One short letter for founders, every Tuesday morning.
            </h2>
            <ul className="space-y-2.5 mb-5">
              {points.map((p) => (
                <li key={p} className="flex gap-3 text-sm md:text-base" style={{ color: "var(--ink-soft)" }}>
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--amber)" }} />
                  {p}
                </li>
              ))}
            </ul>
            <Link href="/newsletter" className="text-sm font-semibold underline" style={{ color: "var(--navy)" }}>
              More about the letter →
            </Link>
          </div>
          <div className="rounded-lg p-6 md:p-7" style={{ background: "#fff", border: "1px solid var(--line)" }}>
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
}
