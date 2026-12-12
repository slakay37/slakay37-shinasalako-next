'use client';
import { useState } from "react";
import Link from "next/link";
import PaystackButton from "@/components/ui/PaystackButton";
import { founderCtaLabels, founderSystems } from "@/lib/data/founder-diagnostic";

const inputStyle = { border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" };

export default function EosClarityBooking({ initialFocus = "" }: { initialFocus?: string }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    focus: founderSystems.includes(initialFocus) ? initialFocus : "",
    times: "",
    note: "",
  });
  const [status, setStatus] = useState<"idle" | "confirming" | "done" | "error">("idle");
  const [reference, setReference] = useState("");

  const ready =
    form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) && form.phone.trim().length >= 7 && form.times.trim();

  async function handlePaid(ref: string) {
    setReference(ref);
    setStatus("confirming");
    try {
      const res = await fetch("/api/eos/clarity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reference: ref }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done" || status === "error" || status === "confirming") {
    return (
      <div className="rounded-lg p-8 text-center" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
        {status === "confirming" && (
          <p className="font-serif text-2xl" style={{ color: "var(--navy)" }}>Confirming your payment…</p>
        )}
        {status === "done" && (
          <>
            <p className="font-serif text-2xl mb-3" style={{ color: "var(--navy)" }}>You&rsquo;re booked.</p>
            <p className="text-sm mb-2" style={{ color: "var(--ink-soft)" }}>
              Your payment is confirmed and a confirmation email is on its way to {form.email}.
            </p>
            <p className="text-sm mb-6" style={{ color: "var(--ink-soft)" }}>
              Within one working day we&rsquo;ll confirm your call time by WhatsApp and email.
            </p>
            <Link
              href="/entrepreneur-os/diagnostic"
              className="inline-block px-6 py-3 rounded-full text-sm font-semibold border-0"
              style={{ background: "var(--navy)", color: "#fff" }}
            >
              Take the diagnostic before your call →
            </Link>
          </>
        )}
        {status === "error" && (
          <>
            <p className="font-serif text-2xl mb-3" style={{ color: "var(--navy)" }}>Payment received. We&rsquo;re checking it.</p>
            <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
              We couldn&rsquo;t confirm it automatically. Please email{" "}
              <a href="mailto:hello@shinasalako.com" style={{ color: "var(--amber)" }}>hello@shinasalako.com</a>{" "}
              with your payment reference <strong>{reference}</strong> and we&rsquo;ll book you in.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {[
        { key: "name", label: "Full name", type: "text", placeholder: "Your name" },
        { key: "email", label: "Email address", type: "email", placeholder: "your@email.com" },
        { key: "phone", label: "WhatsApp number", type: "tel", placeholder: "080..." },
      ].map((f) => (
        <div key={f.key}>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>{f.label}</label>
          <input
            type={f.type}
            required
            placeholder={f.placeholder}
            value={form[f.key as keyof typeof form]}
            onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
            className="w-full px-4 py-3 rounded-lg text-sm outline-none"
            style={inputStyle}
          />
        </div>
      ))}

      <div>
        <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>
          Which system do you want to work on?
        </label>
        <select
          value={form.focus}
          onChange={(e) => setForm({ ...form, focus: e.target.value })}
          className="w-full px-4 py-3 rounded-lg text-sm outline-none"
          style={inputStyle}
        >
          <option value="">Not sure yet</option>
          {founderSystems.map((s) => (
            <option key={s} value={s}>
              {founderCtaLabels[s].replace(/^the /, "The ")}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>
          Which days and times suit you?
        </label>
        <input
          type="text"
          required
          placeholder="e.g. Tuesday or Thursday, 10am to 1pm"
          value={form.times}
          onChange={(e) => setForm({ ...form, times: e.target.value })}
          className="w-full px-4 py-3 rounded-lg text-sm outline-none"
          style={inputStyle}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>
          Anything we should know before the call? <span style={{ color: "var(--muted)", fontWeight: 400 }}>(optional)</span>
        </label>
        <textarea
          rows={3}
          placeholder="Your business, and what feels stuck right now"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
          className="w-full px-4 py-3 rounded-lg text-sm outline-none resize-none"
          style={inputStyle}
        />
      </div>

      <PaystackButton
        productId="eos-clarity"
        email={form.email.trim()}
        name={form.name.trim()}
        label="Pay ₦25,000 and book my call →"
        metadata={{
          phone: form.phone.trim().slice(0, 40),
          focus: form.focus || "Not sure yet",
          times: form.times.trim().slice(0, 200),
          note: form.note.trim().slice(0, 1000),
        }}
        onSuccess={handlePaid}
        disabled={!ready}
        className="w-full py-3.5 rounded-full text-sm font-semibold border-0"
        style={{ background: "var(--amber)", color: "#fff" }}
      />
      {!ready && (
        <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
          Fill in your name, email, WhatsApp number and preferred times to continue.
        </p>
      )}
      <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
        Secure payment by Paystack. The fee counts towards Beyond You if you join within 14 days of your call.
      </p>
    </div>
  );
}
