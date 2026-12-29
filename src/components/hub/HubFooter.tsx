import Link from "next/link";
import SocialLinks from "@/components/global/SocialLinks";

export default function HubFooter() {
  return (
    <footer
      className="pt-12 pb-7 text-sm"
      style={{ background: "#13294b", color: "rgba(255,255,255,0.8)" }}
    >
      <div style={{ maxWidth: "1140px" }} className="mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 md:gap-10 mb-8">

          <div className="col-span-2 md:col-span-1">
            <h4 className="text-[11px] tracking-widest uppercase mb-3" style={{ color: "var(--cream)" }}>
              Shina Salako
            </h4>
            <p className="mb-2">Author, founder and Maxwell Leadership coach · Lagos, Nigeria</p>
            <p>Helping founders build businesses that work beyond them, through the book, the Founder Diagnostic, coaching and the RESET conference.</p>
          </div>

          <div>
            <h4 className="text-[11px] tracking-widest uppercase mb-3" style={{ color: "var(--cream)" }}>The books</h4>
            <ul className="space-y-1.5">
              {[
                { href: "/entrepreneur-os", label: "The Entrepreneur OS" },
                { href: "/fleet", label: "Fleet & Telematics" },
                { href: "/joseph-protocol", label: "The Joseph Protocol" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="border-0 hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.85)" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] tracking-widest uppercase mb-3" style={{ color: "var(--cream)" }}>Start free</h4>
            <ul className="space-y-1.5">
              {[
                { href: "/newsletter", label: "The Tuesday Letter" },
                { href: "/entrepreneur-os/diagnostic", label: "Founder diagnostic" },
                { href: "/entrepreneur-os/ready", label: "Launch Readiness Test" },
                { href: "/entrepreneur-os/reset#ebook", label: "Free RESET 2025 eBook" },
                { href: "/entrepreneur-os/clarity", label: "CLARITY call" },
                { href: "/entrepreneur-os/reset", label: "Reset 3.0" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="border-0 hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.85)" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] tracking-widest uppercase mb-3" style={{ color: "var(--cream)" }}>Connect</h4>
            <ul className="space-y-1.5">
              {[
                { href: "/entrepreneur-os/about", label: "About" },
                { href: "/entrepreneur-os/coaching", label: "Contact" },
                { href: "/entrepreneur-os/privacy", label: "Privacy" },
                { href: "/entrepreneur-os/terms", label: "Terms" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="border-0 hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.85)" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="flex flex-wrap justify-between items-center gap-4 pt-5 text-[13px]"
          style={{ borderTop: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.6)" }}
        >
          <span>© 2026 Shina Salako. All rights reserved.</span>
          <SocialLinks />
          <span>
            shinasalako.com ·{" "}
            <a href="mailto:hello@shinasalako.com" className="border-0 hover:text-white" style={{ color: "rgba(255,255,255,0.6)" }}>
              hello@shinasalako.com
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
