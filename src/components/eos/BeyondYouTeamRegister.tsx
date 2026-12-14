'use client';
import { useState } from "react";
import PaystackButton from "@/components/ui/PaystackButton";

const inputStyle = { border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" };
const labelClass = "block text-sm font-semibold mb-1.5";
const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

/** A manager or business partner joining a founder who has already booked Beyond You. */
export default function BeyondYouTeamRegister({ teamPrice }: { teamPrice: number }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", founderEmail: "", role: "" });
  const [status, setStatus] = useState<"idle" | "confirming" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const sameEmail = form.email.trim().toLowerCase() === form.founderEmail.trim().toLowerCase();
  const ready =
    form.name.trim() &&
    validEmail(form.email.trim()) &&
    validEmail(form.founderEmail.trim()) &&
    !sameEmail &&
    form.phone.trim().length >= 7 &&
    form.role;

  async function handlePaid(ref: string) {
    setReference(ref);
    setStatus("confirming");
    try {
      const res = await fetch("/api/eos/beyond-you-register", {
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
      <div className="rounded-lg p-6 text-center" style={{ background: "#fff", border: "2px solid var(--teal)" }}>
        {status === "confirming" && <p className="font-serif text-xl" style={{ color: "var(--navy)" }}>Confirming your payment…</p>}
        {status === "done" && (
          <>
            <p className="font-serif text-xl mb-2" style={{ color: "var(--navy)" }}>Your team place is reserved.</p>
            <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
              A confirmation email is on its way to {form.email}, with the book and everything you need before the first evening.
            </p>
          </>
        )}
        {status === "error" && (
          <>
            <p className="font-serif text-xl mb-2" style={{ color: "var(--navy)" }}>Payment received. We&rsquo;re checking it.</p>
            <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
              Please email{" "}
              <a href="mailto:hello@shinasalako.com" style={{ color: "var(--amber)" }}>hello@shinasalako.com</a>{" "}
              with your payment reference <strong>{reference}</strong> and we&rsquo;ll confirm your place.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {[
        { key: "name", label: "Your full name", type: "text", placeholder: "Your name" },
        { key: "email", label: "Your email address", type: "email", placeholder: "your@email.com" },
        { key: "phone", label: "Your WhatsApp number", type: "tel", placeholder: "080..." },
        { key: "founderEmail", label: "The email the founder booked with", type: "email", placeholder: "founder@business.com" },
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
        <label className={labelClass} style={{ color: "var(--navy)" }}>Your role in the business</label>
        <select required value={form.role} onChange={set("role")} className="w-full px-4 py-3 rounded-lg text-sm outline-none" style={inputStyle}>
          <option value="">Choose one</option>
          <option>Manager</option>
          <option>Business partner</option>
          <option>Other team member</option>
        </select>
      </div>
      {sameEmail && form.email.trim() && (
        <p className="text-xs" style={{ color: "var(--amber)" }}>Use your own email, not the founder&rsquo;s.</p>
      )}
      <PaystackButton
        productId="beyond-you-team-2027-03"
        email={form.email.trim()}
        name={form.name.trim()}
        label={`Pay ₦${teamPrice.toLocaleString("en-NG")} and join the founder →`}
        metadata={{
          phone: form.phone.trim().slice(0, 40),
          founderEmail: form.founderEmail.trim().toLowerCase().slice(0, 120),
          role: form.role,
        }}
        onSuccess={handlePaid}
        disabled={!ready}
        className="w-full py-3.5 rounded-full text-sm font-semibold border-0"
        style={{ background: "var(--navy)", color: "#fff" }}
      />
      <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
        The founder books first. Up to two people per business. Same evenings, book, workbook and first-evening promise.
      </p>
    </div>
  );
}
