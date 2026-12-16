'use client';
import { useState } from "react";
import { trackLead } from "@/lib/track";
import Link from "next/link";

const inputStyle = { border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" };

export default function FreeResourceForm({
  slug,
  button,
  pdf,
  name,
}: {
  slug: string;
  button: string;
  pdf: string;
  name: string;
}) {
  const [form, setForm] = useState({ name: "", email: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`/api/free/${slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) trackLead("free_resource", "Lead");
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success")
    return (
      <div className="rounded-lg p-7 text-center" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
        <p className="font-serif text-2xl mb-2" style={{ color: "var(--navy)" }}>It&rsquo;s on its way to your inbox.</p>
        <p className="text-sm mb-5" style={{ color: "var(--ink-soft)" }}>
          You can also download {name} now.
        </p>
        <a
          href={pdf}
          target="_blank"
          rel="noopener"
          className="inline-block px-6 py-3 rounded-full text-sm font-semibold border-0 mb-6"
          style={{ background: "var(--navy)", color: "#fff" }}
        >
          Download the PDF →
        </a>
        <p className="text-sm mb-6" style={{ color: "var(--ink-soft)" }}>
          You&rsquo;re also on the list for the <strong>Tuesday Letter</strong>: one short letter for founders every
          Tuesday morning. Unsubscribe any time with one click.
        </p>
        <div className="pt-5" style={{ borderTop: "1px solid var(--line)" }}>
          <p className="text-sm mb-3" style={{ color: "var(--ink-soft)" }}>
            While you wait, find out which of the five systems is holding your business back. 15 questions, about 12 minutes.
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
        {status === "loading" ? "Sending..." : `${button} →`}
      </button>
      <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
        Free. You&rsquo;ll also get the Tuesday Letter, one email a week for founders. Unsubscribe any time.
      </p>
    </form>
  );
}
