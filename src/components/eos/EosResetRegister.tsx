'use client';
import { useEffect, useState } from "react";
import Link from "next/link";
import PaystackButton from "@/components/ui/PaystackButton";

const inputStyle = { border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" };

/** Hide "x of 80 seats left" until this many seats are sold. */
const SHOW_COUNTER_AFTER_SOLD = 10;

export default function EosResetRegister() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", business: "" });
  const [status, setStatus] = useState<"idle" | "confirming" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [seatsLeft, setSeatsLeft] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/eos/reset-seats")
      .then((r) => r.json())
      .then((d) => setSeatsLeft(typeof d.left === "number" ? d.left : null))
      .catch(() => {});
  }, []);

  const ready = form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) && form.phone.trim().length >= 7;

  async function handlePaid(ref: string) {
    setReference(ref);
    setStatus("confirming");
    try {
      const res = await fetch("/api/eos/reset-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference: ref }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status !== "idle") {
    return (
      <div className="rounded-lg p-8 text-center" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
        {status === "confirming" && (
          <p className="font-serif text-2xl" style={{ color: "var(--navy)" }}>Confirming your payment…</p>
        )}
        {status === "done" && (
          <>
            <p className="font-serif text-2xl mb-3" style={{ color: "var(--navy)" }}>Your seat is reserved.</p>
            <p className="text-sm mb-2" style={{ color: "var(--ink-soft)" }}>
              A confirmation email is on its way to {form.email}. We&rsquo;ll email you the venue as soon as it&rsquo;s confirmed.
            </p>
            <p className="text-sm mb-6" style={{ color: "var(--ink-soft)" }}>See you on Saturday 30 January.</p>
            <Link
              href="/entrepreneur-os/diagnostic"
              className="inline-block px-6 py-3 rounded-full text-sm font-semibold border-0"
              style={{ background: "var(--navy)", color: "#fff" }}
            >
              Take the diagnostic before the day →
            </Link>
          </>
        )}
        {status === "error" && (
          <>
            <p className="font-serif text-2xl mb-3" style={{ color: "var(--navy)" }}>Payment received. We&rsquo;re checking it.</p>
            <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
              We couldn&rsquo;t confirm it automatically. Please email{" "}
              <a href="mailto:hello@shinasalako.com" style={{ color: "var(--amber)" }}>hello@shinasalako.com</a>{" "}
              with your payment reference <strong>{reference}</strong> and we&rsquo;ll confirm your seat.
            </p>
          </>
        )}
      </div>
    );
  }

  if (seatsLeft === 0) {
    return (
      <div className="rounded-lg p-8 text-center" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
        <p className="font-serif text-2xl mb-3" style={{ color: "var(--navy)" }}>Reset 3.0 is sold out.</p>
        <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
          All 80 seats are taken. Email{" "}
          <a href="mailto:hello@shinasalako.com" style={{ color: "var(--amber)" }}>hello@shinasalako.com</a>{" "}
          to join the waiting list.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {seatsLeft !== null && 80 - seatsLeft >= SHOW_COUNTER_AFTER_SOLD && (
        <p className="text-sm font-semibold text-center" style={{ color: "var(--amber)" }}>
          {seatsLeft} of 80 seats left
        </p>
      )}
      {[
        { key: "name", label: "Full name", type: "text", placeholder: "Your name" },
        { key: "email", label: "Email address", type: "email", placeholder: "your@email.com" },
        { key: "phone", label: "WhatsApp number", type: "tel", placeholder: "080..." },
        { key: "business", label: "Your business (optional)", type: "text", placeholder: "What are you building?" },
      ].map((f) => (
        <div key={f.key}>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>{f.label}</label>
          <input
            type={f.type}
            required={f.key !== "business"}
            placeholder={f.placeholder}
            value={form[f.key as keyof typeof form]}
            onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
            className="w-full px-4 py-3 rounded-lg text-sm outline-none"
            style={inputStyle}
          />
        </div>
      ))}

      <PaystackButton
        productId="reset-3-ticket"
        email={form.email.trim()}
        name={form.name.trim()}
        label="Pay ₦50,000 and reserve my seat →"
        metadata={{ phone: form.phone.trim().slice(0, 40), business: form.business.trim().slice(0, 200) }}
        onSuccess={handlePaid}
        disabled={!ready}
        className="w-full py-3.5 rounded-full text-sm font-semibold border-0"
        style={{ background: "var(--amber)", color: "#fff" }}
      />
      {!ready && (
        <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
          Fill in your name, email and WhatsApp number to continue.
        </p>
      )}
      <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
        Secure payment by Paystack. See our{" "}
        <Link href="/entrepreneur-os/refund-policy" style={{ color: "var(--amber)" }}>refund policy</Link>.
      </p>
    </div>
  );
}
