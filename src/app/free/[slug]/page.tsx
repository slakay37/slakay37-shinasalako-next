import Image from "next/image";
import { notFound } from "next/navigation";
import GlobalBar from "@/components/global/GlobalBar";
import HubFooter from "@/components/hub/HubFooter";
import FreeResourceForm from "@/components/free/FreeResourceForm";
import { buildMetadata } from "@/lib/metadata";
import { freeResources, getFreeResource } from "@/lib/data/free-resources";

export function generateStaticParams() {
  return freeResources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getFreeResource(slug);
  if (!r) return {};
  return buildMetadata({
    title: `${r.headline} | ${r.name} (free)`,
    description: r.subheadline,
    path: `/free/${r.slug}`,
  });
}

export default async function FreeResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getFreeResource(slug);
  if (!r) notFound();

  return (
    <>
      <GlobalBar />
      <main>
        <section className="py-10 md:py-16" style={{ background: "var(--navy)" }}>
          <div style={{ maxWidth: "1040px" }} className="mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-8 md:gap-12 items-start">
            <div>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
                Free resource · {r.system}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight mb-4" style={{ color: "#fff" }}>
                {r.headline}
              </h1>
              <p className="font-serif italic text-base md:text-lg mb-6" style={{ color: "var(--cream)" }}>
                {r.subheadline}
              </p>
              <div className="rounded-xl p-6 md:p-7" style={{ background: "var(--cream)" }}>
                <FreeResourceForm slug={r.slug} button={r.button} pdf={r.pdf} name={r.name} />
              </div>
            </div>
            <div className="mx-auto w-full max-w-[300px] md:max-w-none">
              <Image
                src={r.image}
                alt={`Page one of ${r.name}`}
                width={911}
                height={1288}
                priority
                className="rounded-md w-full h-auto"
                style={{ boxShadow: "0 30px 60px -20px rgba(0,0,0,.55)" }}
              />
              <p className="text-xs text-center mt-3" style={{ color: "rgba(235,243,251,0.75)" }}>
                {r.pages} printable pages · PDF
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16" style={{ background: "#fff" }}>
          <div style={{ maxWidth: "1040px" }} className="mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
                What&rsquo;s inside
              </p>
              <ul className="space-y-3">
                {r.inside.map((item) => (
                  <li key={item} className="flex gap-3 text-sm md:text-base" style={{ color: "var(--ink-soft)" }}>
                    <span className="mt-2 h-2 w-2 flex-none rounded-full" style={{ background: "var(--amber)" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex gap-5 items-start">
              <Image
                src="/images/shina-smiling.jpg"
                alt="Shina Salako"
                width={160}
                height={160}
                className="rounded-full w-16 h-16 md:w-20 md:h-20 object-cover flex-none"
                style={{ objectPosition: "50% 25%" }}
              />
              <div>
                <p className="text-[11px] tracking-widest uppercase font-bold mb-2" style={{ color: "var(--teal)" }}>
                  Why I made this
                </p>
                <p className="text-sm md:text-base leading-relaxed mb-2" style={{ color: "var(--ink-soft)" }}>
                  {r.why}
                </p>
                <p className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                  Shina Salako, author of The Entrepreneur Operating System
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <HubFooter />
    </>
  );
}
