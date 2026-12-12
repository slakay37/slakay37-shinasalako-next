'use client';
import { useState } from "react";

const inputStyle = { border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" };

export default function EosResetNotify() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/eos/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success")
    return (
      <div className="rounded-lg p-8 text-center" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
        <p className="font-serif text-2xl mb-2" style={{ color: "var(--navy)" }}>You&rsquo;re on the list.</p>
        <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
          Check your inbox for a confirmation. We&rsquo;ll email you the moment registration opens.
        </p>
      </div>
    );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {[
        { key: "name", label: "Full name", type: "text", placeholder: "Your name", required: true },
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
        {status === "loading" ? "Saving..." : "Notify me when registration opens →"}
      </button>
    </form>
  );
}
