'use client';
import { useState } from "react";
import { trackLead } from "@/lib/track";
import Link from "next/link";

const inputStyle = { border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" };

export default function NewsletterForm() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) trackLead("newsletter", "Lead");
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success")
    return (
      <div className="rounded-lg p-7 text-center" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
        <p className="font-serif text-2xl mb-2" style={{ color: "var(--navy)" }}>You&rsquo;re in.</p>
        <p className="text-sm mb-5" style={{ color: "var(--ink-soft)" }}>
          Your first letter arrives on Tuesday morning. A welcome email is on its way to you now.
        </p>
        <div className="pt-5" style={{ borderTop: "1px solid var(--line)" }}>
          <p className="text-sm mb-3" style={{ color: "var(--ink-soft)" }}>
            While you wait, find out which of the five systems is holding your business back. About 12 minutes.
          </p>
          <Link
            href="/entrepreneur-os/diagnostic"
            className="inline-block px-6 py-3 rounded-full text-sm font-semibold border-0"
            style={{ background: "var(--amber)", color: "#fff" }}
          >
            Take the free Founder Diagnostic →
          </Link>
        </div>
      </div>
    );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {[
        { key: "name", label: "First name", type: "text", placeholder: "Your name" },
        { key: "email", label: "Email address", type: "email", placeholder: "your@email.com" },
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
      {status === "error" && (
        <p className="text-sm" style={{ color: "#e53e3e" }}>Something went wrong. Please try again.</p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-3.5 rounded-full text-sm font-semibold border-0"
        style={{ background: "var(--amber)", color: "#fff", opacity: status === "loading" ? 0.7 : 1 }}
      >
        {status === "loading" ? "Signing you up..." : "Send me the Tuesday Letter →"}
      </button>
      <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
        Free. One email a week. Unsubscribe any time with one click.
      </p>
    </form>
  );
}
