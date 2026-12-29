import { buildMetadata } from "@/lib/metadata";
import LaunchReadinessTest from "@/components/eos/LaunchReadinessTest";

export const metadata = buildMetadata({
  title: "Ready to Launch? The Launch Readiness Test",
  description: "25 questions across the five systems every business runs on. Find out if your business is ready to launch, and what to fix first. Free, with the full kit by email.",
  path: "/entrepreneur-os/ready",
});

export default function LaunchReadinessPage() {
  return (
    <main>
      <section className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8 text-center">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--cream)" }}>The Launch Readiness Test · free</p>
          <h1 className="font-serif text-3xl sm:text-4xl mb-4" style={{ color: "#fff" }}>Is your business ready to launch?</h1>
          <p className="font-serif italic text-base md:text-lg mb-3" style={{ color: "var(--cream)" }}>
            Twenty-five honest questions. Five systems. Your score, your red, amber and green items, and the first things to fix before you spend serious money.
          </p>
          <p className="text-sm" style={{ color: "rgba(235,243,251,0.7)" }}>Free · No credit card · Full kit by email</p>
        </div>
      </section>
      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <LaunchReadinessTest />
        </div>
      </section>
    </main>
  );
}
