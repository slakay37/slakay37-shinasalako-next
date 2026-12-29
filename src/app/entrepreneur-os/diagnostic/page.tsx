import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import EosDiagnosticForm from "@/components/eos/EosDiagnosticForm";

export const metadata = buildMetadata({
  title: "The Founder Diagnostic",
  description: "Fifteen questions. Five operating systems. One clear answer about where your business is silently leaking.",
  path: "/entrepreneur-os/diagnostic",
});

export default function EosDiagnosticPage() {
  return (
    <main>
      <section className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8 text-center">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--cream)" }}>The Founder Diagnostic · free</p>
          <h1 className="font-serif text-3xl sm:text-4xl mb-4" style={{ color: "#fff" }}>Find the one system quietly holding your business back.</h1>
          <p className="font-serif italic text-base md:text-lg mb-3" style={{ color: "var(--cream)" }}>
            Fifteen questions. Five operating systems. One clear answer about where your business is silently leaking.
          </p>
          <p className="text-sm" style={{ color: "rgba(235,243,251,0.7)" }}>Free · No credit card · Result in your inbox immediately</p>
          <p className="text-sm mt-4" style={{ color: "rgba(235,243,251,0.85)" }}>
            Not launched yet?{" "}
            <Link href="/entrepreneur-os/ready" style={{ color: "#e89456" }}>
              Take the Launch Readiness Test instead →
            </Link>
          </p>
        </div>
      </section>
      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <EosDiagnosticForm />
        </div>
      </section>
    </main>
  );
}
