import { buildMetadata } from "@/lib/metadata";
import EosCoachingForm from "@/components/eos/EosCoachingForm";

export const metadata = buildMetadata({
  title: "1:1 Founder Coaching with Shina Salako",
  description: "Work directly with Shina Salako, Maxwell Leadership certified coach. For founders ready to fix the leak.",
  path: "/entrepreneur-os/coaching",
});

const pains = [
  "You know what needs to change, but on your own it keeps slipping to next week.",
  "You have read the books. You want someone who has built a business to look at yours.",
  "You need someone to hold you to the plan between sessions, not just give advice.",
];

const faqs = [
  {
    q: "Who is coaching for?",
    a: "Founders who already run a business with customers and a small team, who know what is holding them back and want support to fix it.",
  },
  {
    q: "What do I get?",
    a: "Six one-to-one sessions with Shina over three months, accountability between sessions, and a place on the next Beyond You cohort.",
  },
  {
    q: "How much is it?",
    a: "₦750,000 in full, or two payments of ₦400,000. You pay only after a short call where we both agree it is the right fit.",
  },
  {
    q: "What happens after I apply?",
    a: "Shina reads every application himself. If it looks like a fit, we arrange a short call to talk it through before you pay anything.",
  },
  {
    q: "What if I change my mind?",
    a: "Full refund if you cancel before the first session. After the first session, you get a refund for the sessions you haven't used.",
  },
  {
    q: "Can you work with my leadership team?",
    a: "Yes. Corporate workshops run as half-day or full-day sessions. Choose the workshop option in the form below and we'll be in touch.",
  },
];

export default function EosCoachingPage() {
  return (
    <main>
      <section className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>1:1 Founder Coaching · six sessions · three months</p>
          <h1 className="font-serif text-3xl sm:text-4xl mb-4" style={{ color: "#fff" }}>Fix what is holding your business back, with Shina beside you.</h1>
          <p className="font-serif italic text-base md:text-lg mb-8" style={{ color: "var(--cream)" }}>
            For founders who have found the leak and are ready to fix it with support. And for organisations that want the Entrepreneur OS framework delivered to their leadership team.
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a href="#apply" className="text-base px-7 py-3.5 rounded-full font-semibold" style={{ background: "var(--amber)", color: "#fff" }}>
              Apply for coaching
            </a>
            <span className="text-sm" style={{ color: "rgba(235,243,251,0.8)" }}>
              Nothing to pay until we&rsquo;ve spoken and both agree it&rsquo;s right.
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {[
              { label: "1:1 Founder Coaching · ₦750,000", desc: "Six one-to-one sessions over three months, with accountability between sessions, plus a place on the next Beyond You cohort. Pay in full, or in two payments of ₦400,000. Apply below and we\u2019ll arrange a short call to check the fit before you pay." },
              { label: "Corporate Workshop", desc: "Half-day or full-day sessions for leadership teams. The five operating systems framework applied to your organisation." },
            ].map((item) => (
              <div key={item.label} className="rounded-lg p-6" style={{ background: "rgba(235,243,251,0.07)", border: "1px solid rgba(235,243,251,0.18)" }}>
                <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>{item.label}</p>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(235,243,251,0.9)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Sound familiar?</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-8" style={{ color: "var(--navy)" }}>
            You don&rsquo;t need more information. You need someone in your corner.
          </h2>
          <div className="space-y-4 mb-10">
            {pains.map((p) => (
              <div key={p} className="rounded-lg p-5 flex gap-4" style={{ background: "#fff", border: "1px solid var(--line)" }}>
                <span className="mt-2 h-2 w-2 rounded-full shrink-0" style={{ background: "var(--amber)" }} />
                <p className="text-base leading-relaxed" style={{ color: "var(--ink-soft)" }}>{p}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg p-6" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
            <p className="text-[11px] tracking-widest uppercase font-bold mb-2" style={{ color: "var(--amber)" }}>My promise</p>
            <p className="font-serif text-lg leading-relaxed" style={{ color: "var(--navy)" }}>
              Nothing to pay until we have spoken and agree it is right. If you change your mind before the first session,
              you get a full refund. After that, you get back what you paid for any sessions you haven&rsquo;t used.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Questions</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-6" style={{ color: "var(--navy)" }}>Before you apply</h2>
          <div className="divide-y" style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            {faqs.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer font-semibold text-base list-none flex justify-between gap-4" style={{ color: "var(--navy)" }}>
                  {f.q}
                  <span className="shrink-0" style={{ color: "var(--amber)" }}>+</span>
                </summary>
                <p className="text-sm leading-relaxed mt-3" style={{ color: "var(--ink-soft)" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="py-16 md:py-24 scroll-mt-20" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "680px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Apply</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>Get the support to fix it</h2>
          <p className="font-serif italic text-sm md:text-base mb-8" style={{ color: "var(--ink-soft)" }}>
            It takes about three minutes, and it helps me see whether I can actually help you. I read every application myself. There&rsquo;s nothing to pay until we&rsquo;ve had a short call and both agree it&rsquo;s right.
          </p>
          <EosCoachingForm />
        </div>
      </section>
    </main>
  );
}
