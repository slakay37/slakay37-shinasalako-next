import Image from "next/image";
import GlobalBar from "@/components/global/GlobalBar";
import HubFooter from "@/components/hub/HubFooter";
import NewsletterForm from "@/components/newsletter/NewsletterForm";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "The Tuesday Letter: build a business that runs beyond you",
  description:
    "One short letter every Tuesday for founders who still carry everything. A real story, one lesson and one thing to do that week. Free, from Shina Salako.",
  path: "/newsletter",
});

const youGet = [
  "One story from building my own business each week, mistakes included, so you don't have to repeat them",
  "One practical exercise you can do that week, like listing everything that waits for you",
  "New free worksheets from the five systems of The Entrepreneur Operating System, sent to you first",
  "First word when Reset, CLARITY calls and Beyond You cohorts open",
];

const proof = [
  "Started his first business in 2009 with ₦30,000",
  "Built SALCOMMS over 15+ years, serving enterprise fleets across Nigeria",
  "Author of The Entrepreneur Operating System",
  "Certified John Maxwell Leadership Team coach and speaker",
];

export default function NewsletterPage() {
  return (
    <>
      <GlobalBar />
      <main>
        <section className="py-10 md:py-16" style={{ background: "var(--navy)" }}>
          <div style={{ maxWidth: "1040px" }} className="mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-8 md:gap-12 items-center">
            <div>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>
                The Tuesday Letter · free
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight mb-4" style={{ color: "#fff" }}>
                Build a business that can run beyond you.
              </h1>
              <p className="font-serif italic text-base md:text-lg" style={{ color: "var(--cream)" }}>
                One short letter every Tuesday for founders who still carry everything. A real story, the lesson in it,
                and one thing to do that week.
              </p>
            </div>
            <div className="rounded-xl p-6 md:p-7" style={{ background: "var(--cream)" }}>
              <NewsletterForm />
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16" style={{ background: "#fff" }}>
          <div style={{ maxWidth: "1040px" }} className="mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
                What you get each Tuesday
              </p>
              <ul className="space-y-3">
                {youGet.map((item) => (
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
                  Who writes it
                </p>
                <p className="text-sm md:text-base leading-relaxed mb-3" style={{ color: "var(--ink-soft)" }}>
                  I&rsquo;m Shina Salako. Years after starting my business, I woke up as the busiest employee in it.
                  Every call, payment and decision waited for me. I write the Tuesday Letter so you can gain some mileage
                  from my experience and build the systems earlier than I did.
                </p>
                <ul className="space-y-1.5">
                  {proof.map((p) => (
                    <li key={p} className="text-sm" style={{ color: "var(--navy)" }}>· {p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16" style={{ background: "var(--cream)" }}>
          <div style={{ maxWidth: "520px" }} className="mx-auto px-5 md:px-8">
            <h2 className="font-serif text-2xl sm:text-3xl mb-5 text-center" style={{ color: "var(--navy)" }}>
              Your business can grow beyond you. Start with one letter on Tuesday.
            </h2>
            <NewsletterForm />
          </div>
        </section>
      </main>
      <HubFooter />
    </>
  );
}
