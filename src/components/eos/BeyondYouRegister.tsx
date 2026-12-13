'use client';
import { useEffect, useState } from "react";
import Link from "next/link";
import PaystackButton from "@/components/ui/PaystackButton";
import { founderCtaLabels, founderSystems } from "@/lib/data/founder-diagnostic";

const inputStyle = { border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" };
const labelClass = "block text-sm font-semibold mb-1.5";
const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export default function BeyondYouRegister({ fullPrice, dates }: { fullPrice: number; dates: string }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", business: "", team: "", focus: "", bottleneck: "" });
  const [quote, setQuote] = useState<{ email: string; amountNaira: number; credit: boolean; creditType: "clarity" | "reset" | null } | null>(null);
  const [status, setStatus] = useState<"idle" | "confirming" | "done" | "error">("idle");
  const [reference, setReference] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  // Check for a CLARITY or Reset credit once a valid email has been typed.
  useEffect(() => {
    const email = form.email.trim();
    if (!validEmail(email)) return;
    const t = setTimeout(() => {
      fetch("/api/eos/beyond-you-price", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => d && typeof d.amountNaira === "number" && setQuote({ email, ...d }))
        .catch(() => {});
    }, 600);
    return () => clearTimeout(t);
  }, [form.email]);

  const ready =
    form.name.trim() && validEmail(form.email.trim()) && form.phone.trim().length >= 7 && form.business.trim() && form.team;
  // Only trust a quote for the email currently typed.
  const price = quote && quote.email === form.email.trim() ? quote : null;
  const amount = price?.amountNaira ?? fullPrice;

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
      <div className="rounded-lg p-8 text-center" style={{ background: "#fff", border: "2px solid var(--amber)" }}>
        {status === "confirming" && (
          <p className="font-serif text-2xl" style={{ color: "var(--navy)" }}>Confirming your payment…</p>
        )}
        {status === "done" && (
          <>
            <p className="font-serif text-2xl mb-3" style={{ color: "var(--navy)" }}>Your place is reserved.</p>
            <p className="text-sm mb-6" style={{ color: "var(--ink-soft)" }}>
              A confirmation email is on its way to {form.email}. We&rsquo;ll send the joining link and timetable
              before {dates.replace(/ to .*/, "")}.
            </p>
            <Link
              href="/entrepreneur-os/diagnostic"
              className="inline-block px-6 py-3 rounded-full text-sm font-semibold border-0"
              style={{ background: "var(--navy)", color: "#fff" }}
            >
              Take the Founder Diagnostic →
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
    <div className="space-y-5">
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
        <label className={labelClass} style={{ color: "var(--navy)" }}>What still depends on you that shouldn&rsquo;t? (optional)</label>
        <textarea
          rows={3}
          placeholder="A few sentences is fine. It helps me prepare for your business."
          value={form.bottleneck}
          onChange={set("bottleneck")}
          className="w-full px-4 py-3 rounded-lg text-sm outline-none"
          style={inputStyle}
        />
      </div>

      {price?.credit && (
        <p className="text-sm rounded-lg p-3" style={{ background: "#fff", border: "1px solid var(--teal)", color: "var(--navy)" }}>
          Your {price.creditType === "reset" ? "Reset 3.0 ticket" : "CLARITY call"} credit is applied. You pay <strong>{naira(price.amountNaira)}</strong> instead of {naira(fullPrice)}.
        </p>
      )}

      <PaystackButton
        productId="beyond-you-2027-03"
        email={form.email.trim()}
        name={form.name.trim()}
        label={`Pay ${naira(amount)} and reserve my place →`}
        metadata={{
          phone: form.phone.trim().slice(0, 40),
          business: form.business.trim().slice(0, 200),
          team: form.team,
          focus: form.focus || "Not sure yet",
          bottleneck: form.bottleneck.trim().slice(0, 500),
        }}
        onSuccess={handlePaid}
        disabled={!ready}
        className="w-full py-3.5 rounded-full text-sm font-semibold border-0"
        style={{ background: "var(--amber)", color: "#fff" }}
      />
      {!ready && (
        <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
          Fill in your name, email, WhatsApp number, business and team size to continue.
        </p>
      )}
      <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
        Secure payment by Paystack. Had a CLARITY call or a Reset 3.0 ticket? Use the same email and the credit is applied automatically.
        See our <Link href="/entrepreneur-os/refund-policy" style={{ color: "var(--amber)" }}>refund policy</Link>.
      </p>
    </div>
  );
}
