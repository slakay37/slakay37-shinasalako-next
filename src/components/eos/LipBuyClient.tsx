'use client';
import { useState } from "react";
import PaystackButton from "@/components/ui/PaystackButton";

/** Buy box for Leadership in Practice (eBook). Delivery is done by the Paystack webhook. */
export default function LipBuyClient() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [done, setDone] = useState<string | null>(null);

  if (done) return (
    <div className="rounded-2xl p-10 text-center" style={{ background: "#fff", border: "1px solid var(--line)", boxShadow: "0 20px 50px -20px rgba(20,33,61,0.15)" }}>
      <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(255,107,0,0.1)" }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M20 6L9 17L4 12" stroke="var(--amber)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Payment received</p>
      <h2 className="font-serif text-2xl mb-4" style={{ color: "var(--navy)" }}>Your book is on its way.</h2>
      <p className="text-sm mb-2" style={{ color: "var(--ink-soft)" }}>The download link is being sent to</p>
      <p className="text-sm font-semibold mb-4" style={{ color: "var(--navy)" }}>{done}</p>
      <p className="text-xs" style={{ color: "var(--muted)" }}>
        It usually arrives within a few minutes. Check your spam folder if you can&rsquo;t see it. The link works for 48 hours, so save the PDF once it&rsquo;s downloaded.
      </p>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl p-7 md:p-9" style={{ border: "2px solid var(--amber)" }}>
      <div className="flex items-baseline justify-between gap-4 mb-1">
        <p className="text-[11px] tracking-widest uppercase font-bold" style={{ color: "var(--amber)" }}>eBook · PDF</p>
        <p className="font-serif text-3xl font-bold" style={{ color: "var(--navy)" }}>₦10,000</p>
      </div>
      <p className="text-xs mb-6" style={{ color: "var(--muted)" }}>126 pages · 100 tools · delivered to your inbox straight after payment</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>Full name</label>
          <input
            type="text" required placeholder="Your name" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-3 rounded-lg text-sm outline-none"
            style={{ border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" }}
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>Email address</label>
          <input
            type="email" required placeholder="your@email.com" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg text-sm outline-none"
            style={{ border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" }}
          />
        </div>
      </div>
      <PaystackButton
        productId="lip-founder-ebook"
        email={form.email} name={form.name}
        label="Buy the eBook · ₦10,000"
        onSuccess={() => setDone(form.email)}
        className="w-full py-3.5 rounded-full text-sm font-semibold border-0"
        style={{ background: "var(--amber)", color: "#fff" }}
      />
      <p className="text-xs text-center mt-4" style={{ color: "var(--muted)" }}>
        Secured by Paystack · Nigerian cards, bank transfer &amp; USSD supported.
      </p>
    </div>
  );
}
