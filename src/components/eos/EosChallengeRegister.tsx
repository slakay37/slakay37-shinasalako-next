'use client';
import { useEffect, useRef, useState } from "react";
import { trackStep } from "@/lib/track";
import Link from "next/link";
import PaystackButton from "@/components/ui/PaystackButton";

const inputStyle = { border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" };
// Joining closes at 6pm Lagos on Saturday 23 January 2027 (matches CHALLENGE_SALES_CLOSE).
const CLOSES = Date.parse("2027-01-23T18:00:00+01:00");

export default function EosChallengeRegister() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [status, setStatus] = useState<"idle" | "confirming" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [dayOne, setDayOne] = useState("");
  const [closed] = useState(() => Date.now() >= CLOSES);

  // Step tracking: where do visitors stop before paying?
  const PRODUCT = "founder-challenge-2027-01";
  const rootRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href="#join"]');
      if (a) trackStep("join_click", PRODUCT);
    };
    document.addEventListener("click", onClick);
    let seen = false;
    const io = new IntersectionObserver((entries) => {
      if (!seen && entries.some((en) => en.isIntersecting)) {
        seen = true;
        trackStep("join_section_view", PRODUCT);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    if (rootRef.current) io.observe(rootRef.current);
    return () => { document.removeEventListener("click", onClick); io.disconnect(); };
  }, []);

  const ready = form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

  async function handlePaid(ref: string) {
    setReference(ref);
    setStatus("confirming");
    try {
      const res = await fetch("/api/eos/challenge-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference: ref }),
      });
      const data = await res.json().catch(() => ({}));
      if (data?.dayOne) setDayOne(String(data.dayOne));
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (closed) {
    return (
      <div className="rounded-lg p-8 text-center" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
        <p className="font-serif text-2xl mb-3" style={{ color: "var(--navy)" }}>Joining has closed.</p>
        <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
          This round of the challenge has ended. Start with the{" "}
          <Link href="/entrepreneur-os/diagnostic" style={{ color: "var(--amber)" }}>Founder Diagnostic</Link> in the meantime.
        </p>
      </div>
    );
  }

  if (status !== "idle") {
    return (
      <div className="rounded-lg p-8 text-center" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
        {status === "confirming" && (
          <p className="font-serif text-2xl" style={{ color: "var(--navy)" }}>Confirming your payment…</p>
        )}
        {status === "done" && (
          <>
            <p className="font-serif text-2xl mb-3" style={{ color: "var(--navy)" }}>You&rsquo;re in.</p>
            <p className="text-sm mb-2" style={{ color: "var(--ink-soft)" }}>
              Your Day 1 email arrives {dayOne ? `on ${dayOne} ` : ""}at 6am. A confirmation is on its way to {form.email}.
            </p>
            <p className="text-sm mb-6" style={{ color: "var(--ink-soft)" }}>
              While you wait, take the Founder Diagnostic so you know your starting score.
            </p>
            <Link
              href="/entrepreneur-os/diagnostic"
              className="inline-block px-6 py-3 rounded-full text-sm font-semibold border-0"
              style={{ background: "var(--navy)", color: "#fff" }}
            >
              Take the diagnostic →
            </Link>
          </>
        )}
        {status === "error" && (
          <>
            <p className="font-serif text-2xl mb-3" style={{ color: "var(--navy)" }}>Payment received. We&rsquo;re checking it.</p>
            <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
              We couldn&rsquo;t confirm it automatically. Please email{" "}
              <a href="mailto:hello@shinasalako.com" style={{ color: "var(--amber)" }}>hello@shinasalako.com</a>{" "}
              with your payment reference <strong>{reference}</strong> and we&rsquo;ll confirm your place.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div ref={rootRef} className="space-y-5">
      {[
        { key: "name", label: "First name", type: "text", placeholder: "Your name", required: true },
        { key: "email", label: "Email address", type: "email", placeholder: "your@email.com", required: true },
        { key: "phone", label: "WhatsApp number (optional)", type: "tel", placeholder: "080...", required: false },
      ].map((f) => (
        <div key={f.key}>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>{f.label}</label>
          <input
            type={f.type}
            required={f.required}
            placeholder={f.placeholder}
            value={form[f.key as keyof typeof form]}
            onChange={(e) => {
              if (!started.current) { started.current = true; trackStep("form_start", PRODUCT); }
              setForm({ ...form, [f.key]: e.target.value });
            }}
            className="w-full px-4 py-3 rounded-lg text-sm outline-none"
            style={inputStyle}
          />
        </div>
      ))}

      <PaystackButton
        productId="founder-challenge-2027-01"
        email={form.email.trim()}
        name={form.name.trim()}
        label="Join for ₦5,000 →"
        metadata={{ phone: form.phone.trim().slice(0, 40) }}
        onSuccess={handlePaid}
        disabled={!ready}
        className="w-full py-3.5 rounded-full text-sm font-semibold border-0"
        style={{ background: "var(--amber)", color: "#fff" }}
      />
      <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
        ₦5,000. 14 daily emails, the workbook, three live Zoom calls and the members&rsquo; WhatsApp group.
      </p>
      <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
        Secure payment by Paystack. See our{" "}
        <Link href="/entrepreneur-os/refund-policy" style={{ color: "var(--amber)" }}>refund policy</Link>.
      </p>
    </div>
  );
}
