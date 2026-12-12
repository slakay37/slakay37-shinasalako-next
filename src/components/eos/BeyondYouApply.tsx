'use client';
import { useState } from "react";
import Link from "next/link";
import { founderCtaLabels, founderSystems } from "@/lib/data/founder-diagnostic";

const inputStyle = { border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" };
const labelClass = "block text-sm font-semibold mb-1.5";

export default function BeyondYouApply() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    team: "",
    focus: "",
    bottleneck: "",
    clarity: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/eos/beyond-you", {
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
        <p className="font-serif text-2xl mb-3" style={{ color: "var(--navy)" }}>Thank you. Your application is in.</p>
        <p className="text-sm mb-6" style={{ color: "var(--ink-soft)" }}>
          We&rsquo;ll reply within two working days by email and WhatsApp. If you haven&rsquo;t taken the Founder
          Diagnostic yet, do it now so we start from your real score.
        </p>
        <Link
          href="/entrepreneur-os/diagnostic"
          className="inline-block px-6 py-3 rounded-full text-sm font-semibold border-0"
          style={{ background: "var(--navy)", color: "#fff" }}
        >
          Take the Founder Diagnostic →
        </Link>
      </div>
    );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {[
        { key: "name", label: "Full name", type: "text", placeholder: "Your name" },
        { key: "email", label: "Email address", type: "email", placeholder: "your@email.com" },
        { key: "phone", label: "WhatsApp number", type: "tel", placeholder: "080..." },
        { key: "business", label: "Your business, and what it does", type: "text", placeholder: "e.g. Ade Foods, packaged snacks for supermarkets" },
      ].map((f) => (
        <div key={f.key}>
          <label className={labelClass} style={{ color: "var(--navy)" }}>{f.label}</label>
          <input
            type={f.type}
            required
            placeholder={f.placeholder}
            value={form[f.key as keyof typeof form]}
            onChange={set(f.key as keyof typeof form)}
            className="w-full px-4 py-3 rounded-lg text-sm outline-none"
            style={inputStyle}
          />
        </div>
      ))}

      <div>
        <label className={labelClass} style={{ color: "var(--navy)" }}>How many people work in the business?</label>
        <select required value={form.team} onChange={set("team")} className="w-full px-4 py-3 rounded-lg text-sm outline-none" style={inputStyle}>
          <option value="">Choose one</option>
          <option>Just me</option>
          <option>2 to 5</option>
          <option>6 to 20</option>
          <option>21 to 50</option>
          <option>More than 50</option>
        </select>
      </div>

      <div>
        <label className={labelClass} style={{ color: "var(--navy)" }}>Which system is holding the business back most?</label>
        <select value={form.focus} onChange={set("focus")} className="w-full px-4 py-3 rounded-lg text-sm outline-none" style={inputStyle}>
          <option value="">Not sure yet</option>
          {founderSystems.map((s) => (
            <option key={s} value={s}>
              {founderCtaLabels[s].replace(/^the /, "The ")}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} style={{ color: "var(--navy)" }}>What still depends on you that shouldn&rsquo;t?</label>
        <textarea
          required
          rows={4}
          placeholder="A few sentences is fine."
          value={form.bottleneck}
          onChange={set("bottleneck")}
          className="w-full px-4 py-3 rounded-lg text-sm outline-none"
          style={inputStyle}
        />
      </div>

      <div>
        <label className={labelClass} style={{ color: "var(--navy)" }}>Have you had a CLARITY call with Shina?</label>
        <select required value={form.clarity} onChange={set("clarity")} className="w-full px-4 py-3 rounded-lg text-sm outline-none" style={inputStyle}>
          <option value="">Choose one</option>
          <option>Yes</option>
          <option>Not yet</option>
        </select>
      </div>

      {status === "error" && (
        <p className="text-sm" style={{ color: "#e53e3e" }}>Something went wrong. Please try again.</p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-3.5 rounded-full text-sm font-semibold border-0"
        style={{ background: "var(--amber)", color: "#fff", opacity: status === "loading" ? 0.7 : 1 }}
      >
        {status === "loading" ? "Sending..." : "Apply for Beyond You →"}
      </button>
      <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
        Applying is free and doesn&rsquo;t commit you to anything. Payment details come only if we agree it&rsquo;s the right fit.
      </p>
    </form>
  );
}
