'use client';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PaystackButton from "@/components/ui/PaystackButton";
import FleetTestimonial from "@/components/fleet/FleetTestimonial";

export default function FleetBookClient() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const needsDelivery = !form.phone.trim() || form.address.trim().length < 10;
  const delivery = { phone: form.phone.trim(), address: form.address.trim() };
  const [successInfo, setSuccessInfo] = useState<{ product: string; email: string } | null>(null);

  async function handleSuccess(reference: string, product: string, amount: number) {
    await fetch("/api/fleet/book-purchase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, reference, product, amount }),
    });
    setSuccessInfo({ product, email: form.email });
  }

  return (
    <main>
      <section className="py-16 md:py-24" style={{ background: "var(--navy)" }}>
        <div style={{ maxWidth: "1140px" }} className="mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <Image
                src="/images/cover-fleet.jpg"
                alt="Telematics & Fleet Management book cover"
                width={280}
                height={400}
                className="rounded-lg"
                style={{ boxShadow: "0 26px 60px rgba(0,0,0,.45)" }}
                priority
              />
            </div>
            <div>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--cream)" }}>
                Telematics &amp; Fleet Management · by Shina Salako
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-4" style={{ color: "#fff" }}>
                Run a fleet you can see, control and trust.
              </h1>
              <p className="font-serif italic text-base md:text-lg mb-6" style={{ color: "var(--cream)" }}>
                The operating playbook for fleet leaders in emerging markets: visibility, control, safety, efficiency and growth.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  "Over 210 pages · Three parts · 27 chapters",
                  "Eighteen practitioner appendices",
                  "The seven-layer Fleet Operating System",
                  "Extended Guinness Nigeria case study",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <span className="mt-2 w-3 h-0.5 flex-shrink-0 inline-block" style={{ background: "var(--amber)" }} />
                    <span className="text-sm" style={{ color: "rgba(235,243,251,0.9)" }}>{point}</span>
                  </div>
                ))}
              </div>
              <Link
                href="#buy"
                className="inline-block text-center px-7 py-3.5 rounded-full text-sm font-semibold border-0"
                style={{ background: "var(--amber)", color: "#fff" }}
              >
                Get the book from ₦12,500
              </Link>
              <p className="text-sm mt-4" style={{ color: "rgba(235,243,251,0.8)" }}>
                Paperback ₦25,000, eBook ₦12,500, or both ₦30,000.{" "}
                <Link href="/fleet/firstlook" className="underline" style={{ color: "#fff" }}>Read the First Look free</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FleetTestimonial background="#fff" />

      <section className="py-16 md:py-20" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Questions</p>
          <h2 className="font-serif text-2xl sm:text-3xl mb-6" style={{ color: "var(--navy)" }}>Before you buy</h2>
          <div className="divide-y" style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
            {[
              { q: "Who is this book for?", a: "Fleet managers, logistics heads, transport owners and business owners who run vehicles and want to see, control and improve what their fleet is doing." },
              { q: "Which format should I buy?", a: "The paperback (₦25,000) to keep on your desk and share with your team. The eBook (₦12,500) to start reading today. Both (₦30,000) to do both." },
              { q: "How long does delivery take?", a: "The eBook link arrives by email within a few minutes. The paperback is dispatched within 1 to 2 business days, and we email you when it ships." },
              { q: "Can I read some of it first?", a: "Yes. The First Look is free and gives you a taste of the book before you buy." },
              { q: "What if it isn't right for me?", a: "Unopened paperbacks can be returned within 7 days of delivery for a full refund, minus delivery. eBooks can't be refunded once downloaded. If a download doesn't work, email us within 48 hours and we'll fix it." },
            ].map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer font-semibold text-base list-none flex justify-between gap-4" style={{ color: "var(--navy)" }}>
                  {f.q}
                  <span className="shrink-0" style={{ color: "var(--amber)" }}>+</span>
                </summary>
                <p className="text-sm leading-relaxed mt-3" style={{ color: "var(--ink-soft)" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" style={{ background: "var(--cream)" }} id="buy">
        <div style={{ maxWidth: "680px" }} className="mx-auto px-5 md:px-8">
          {successInfo ? (
            <div
              className="rounded-2xl p-10 md:p-12 text-center"
              style={{ background: "#fff", border: "1px solid var(--line)", boxShadow: "0 20px 50px -20px rgba(20,33,61,0.15)" }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: "rgba(255,107,0,0.1)" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17L4 12" stroke="var(--amber)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>
                Order confirmed
              </p>
              <h2 className="font-serif text-2xl md:text-3xl mb-4" style={{ color: "var(--navy)" }}>
                You&rsquo;re all set.
              </h2>
              <p className="text-sm md:text-base leading-relaxed mb-2" style={{ color: "var(--ink-soft)" }}>
                Your <strong>{successInfo.product}</strong> confirmation has been sent to
              </p>
              <p className="text-sm md:text-base font-semibold mb-8" style={{ color: "var(--navy)" }}>
                {successInfo.email}
              </p>
              <div className="rounded-lg p-5 mb-8 text-left" style={{ background: "var(--cream)" }}>
                <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
                  {successInfo.product === "eBook"
                    ? "Check your inbox. Your eBook link will arrive within a few minutes."
                    : successInfo.product === "Paperback + eBook"
                    ? "Your eBook link will arrive within a few minutes, and your paperback will be dispatched within 1–2 business days."
                    : "Your paperback will be dispatched within 1–2 business days. We'll email you a tracking update when it ships."}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/fleet/assessment"
                  className="inline-block text-center px-7 py-3.5 rounded-full text-sm font-semibold border-0"
                  style={{ background: "var(--navy)", color: "#fff" }}
                >
                  Take the FOS assessment
                </Link>
                <Link
                  href="/fleet"
                  className="inline-block text-center px-7 py-3.5 rounded-full text-sm font-semibold"
                  style={{ background: "transparent", color: "var(--navy)", border: "1.5px solid var(--navy)" }}
                >
                  Back to Fleet & Telematics
                </Link>
              </div>
            </div>
          ) : (
            <>
              <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Get your copy</p>
              <h2 className="font-serif text-2xl sm:text-3xl mb-4" style={{ color: "var(--navy)" }}>Start running a fleet you can see and control</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div>
                  <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>Full name</label>
                  <input
                    type="text" required placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                    style={{ border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>Email address</label>
                  <input
                    type="email" required placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                    style={{ border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" }}
                  />
                </div>
              </div>

              <div className="rounded-lg p-5 mb-8" style={{ background: "rgba(13,115,119,0.05)", border: "1px solid var(--line)" }}>
                <p className="text-sm font-semibold mb-1" style={{ color: "var(--navy)" }}>Ordering the printed book?</p>
                <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>Add your phone number and delivery address. Not needed for the eBook alone.</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="tel" placeholder="Phone number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                    style={{ border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" }}
                  />
                  <input
                    type="text" placeholder="Delivery address, city and state"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none sm:col-span-2"
                    style={{ border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-white rounded-lg p-7" style={{ border: "1px solid var(--line)" }}>
                  <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Paperback</p>
                  <p className="font-serif text-3xl font-bold mb-1" style={{ color: "var(--navy)" }}>₦25,000</p>
                  <p className="text-xs mb-5" style={{ color: "var(--muted)" }}>Delivery included anywhere in Nigeria</p>
                  <PaystackButton
                    productId="fleet-book-paperback"
                    email={form.email} name={form.name}
                    metadata={delivery}
                    disabled={needsDelivery}
                    label={needsDelivery ? "Add address first" : "Buy Paperback"}
                    onSuccess={(ref) => handleSuccess(ref, "Paperback", 25000)}
                    className="w-full py-3 rounded-full text-sm font-semibold border-0"
                    style={{ background: "var(--navy)", color: "#fff" }}
                  />
                </div>
                <div className="bg-white rounded-lg p-7" style={{ border: "2px solid var(--amber)" }}>
                  <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--amber)" }}>eBook · PDF</p>
                  <p className="font-serif text-3xl font-bold mb-1" style={{ color: "var(--navy)" }}>₦12,500</p>
                  <p className="text-xs mb-5" style={{ color: "var(--muted)" }}>Instant delivery · Read on any device</p>
                  <PaystackButton
                    productId="fleet-book-ebook"
                    email={form.email} name={form.name}
                    label="Buy eBook"
                    onSuccess={(ref) => handleSuccess(ref, "eBook", 12500)}
                    className="w-full py-3 rounded-full text-sm font-semibold border-0"
                    style={{ background: "var(--amber)", color: "#fff" }}
                  />
                </div>
                <div className="bg-white rounded-lg p-7" style={{ border: "1px solid var(--line)" }}>
                  <p className="text-[11px] tracking-widest uppercase font-bold mb-3" style={{ color: "var(--teal)" }}>Paperback + eBook</p>
                  <p className="font-serif text-3xl font-bold mb-1" style={{ color: "var(--navy)" }}>₦30,000</p>
                  <p className="text-xs mb-5" style={{ color: "var(--muted)" }}>eBook today, printed copy delivered</p>
                  <PaystackButton
                    productId="fleet-book-bundle"
                    email={form.email} name={form.name}
                    metadata={delivery}
                    disabled={needsDelivery}
                    label={needsDelivery ? "Add address first" : "Buy both"}
                    onSuccess={(ref) => handleSuccess(ref, "Paperback + eBook", 30000)}
                    className="w-full py-3 rounded-full text-sm font-semibold border-0"
                    style={{ background: "var(--navy)", color: "#fff" }}
                  />
                </div>
              </div>
              <p className="text-xs text-center mt-4" style={{ color: "var(--muted)" }}>
                Secured by Paystack · Nigerian cards, bank transfer & USSD supported.
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
