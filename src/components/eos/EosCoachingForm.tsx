'use client';
import { useState } from "react";
import { trackLead } from "@/lib/track";
import Link from "next/link";
import { coachingQuestions, weakestSystemOptions } from "@/lib/data/coaching-application";

type Status = "idle" | "loading" | "success" | "error";

const inputStyle = { border: "1px solid var(--line)", background: "#fff", color: "var(--ink)" };
const inputClass = "w-full px-4 py-3 rounded-lg text-sm outline-none";
const labelClass = "block text-sm font-semibold mb-1.5";

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label className={labelClass} style={{ color: "var(--navy)" }}>{label}</label>
      {hint && <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>{hint}</p>}
      {children}
    </div>
  );
}

function Decline({ reason }: { reason: "stage" | "budget" }) {
  return (
    <div className="rounded-lg p-6" style={{ background: "#fff", border: "2px solid var(--teal)" }}>
      {reason === "stage" ? (
        <>
          <p className="font-serif text-xl mb-2" style={{ color: "var(--navy)" }}>Thank you for being honest.</p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--ink-soft)" }}>
            Coaching is built for founders who already have customers and a team, so it wouldn&rsquo;t be fair to take
            your money yet. Start with the book and the free Founder Diagnostic. They&rsquo;ll get the foundations right,
            and once the business is selling, come back and apply. I&rsquo;d love to work with you then.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/entrepreneur-os/diagnostic" className="text-center px-6 py-3 rounded-full text-sm font-semibold" style={{ background: "var(--amber)", color: "#fff" }}>Take the Founder Diagnostic</Link>
            <Link href="/entrepreneur-os/book" className="text-center px-6 py-3 rounded-full text-sm font-semibold" style={{ border: "1.5px solid var(--navy)", color: "var(--navy)" }}>Get the book</Link>
          </div>
        </>
      ) : (
        <>
          <p className="font-serif text-xl mb-2" style={{ color: "var(--navy)" }}>That&rsquo;s fine, and thank you for saying so.</p>
          <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--ink-soft)" }}>
            Beyond You gives you the same five systems in three live evenings, working on your own business, for
            ₦150,000. For most founders at this point it&rsquo;s the right next step, and coaching will still be here after.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/entrepreneur-os/beyond-you" className="text-center px-6 py-3 rounded-full text-sm font-semibold" style={{ background: "var(--amber)", color: "#fff" }}>See Beyond You</Link>
            <Link href="/entrepreneur-os/diagnostic" className="text-center px-6 py-3 rounded-full text-sm font-semibold" style={{ border: "1.5px solid var(--navy)", color: "var(--navy)" }}>Take the Founder Diagnostic</Link>
          </div>
        </>
      )}
    </div>
  );
}

export default function EosCoachingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [type, setType] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", whatsapp: "", business: "", challenge: "", outcome: "", weakest: "", other: "",
  });
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const isCoaching = type === "1:1 Founder Coaching";
  const declineReason = isCoaching
    ? coachingQuestions.flatMap((q) => (answers[q.id] !== undefined ? [q.options[answers[q.id]].decline] : [])).find(Boolean)
    : undefined;

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isCoaching && coachingQuestions.some((q) => answers[q.id] === undefined)) return;
    setStatus("loading");
    const payload = isCoaching
      ? {
          ...form,
          type,
          answers: coachingQuestions.map((q) => ({ id: q.id, option: answers[q.id] })),
        }
      : { name: form.name, email: form.email, business: form.business, challenge: form.challenge, type };
    try {
      const res = await fetch("/api/eos/coaching", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) trackLead("coaching_application", "SubmitApplication");
      setStatus(res.ok ? "success" : "error");
    } catch { setStatus("error"); }
  }

  if (status === "success") return (
    <div className="rounded-lg p-8 text-center" style={{ background: "#fff", border: "1px solid var(--line)" }}>
      <p className="font-serif text-2xl mb-2" style={{ color: "var(--navy)" }}>Thank you, {form.name.split(" ")[0]}.</p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
        {isCoaching
          ? "I read every application myself. If it looks like a fit, we'll be in touch within two business days to arrange a short call. There's nothing to pay until we've both agreed it's right."
          : "We've received your enquiry and will respond within two business days."}
      </p>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="What would you like to talk about?">
        <select required value={type} onChange={(e) => setType(e.target.value)} className={inputClass} style={inputStyle}>
          <option value="">Select one</option>
          <option>1:1 Founder Coaching</option>
          <option>Corporate Workshop</option>
          <option>Speaking Engagement</option>
        </select>
      </Field>

      {type && (
        <>
          <Field label="Full name">
            <input required value={form.name} onChange={set("name")} placeholder="Your name" className={inputClass} style={inputStyle} />
          </Field>
          <Field label="Email address">
            <input required type="email" value={form.email} onChange={set("email")} placeholder="your@email.com" className={inputClass} style={inputStyle} />
          </Field>
          {isCoaching && (
            <Field label="WhatsApp number" hint="So we can arrange the call quickly. Optional.">
              <input type="tel" value={form.whatsapp} onChange={set("whatsapp")} placeholder="+234..." className={inputClass} style={inputStyle} />
            </Field>
          )}
          <Field label={isCoaching ? "Your business, and what it does" : "Business or organisation"}>
            <input required value={form.business} onChange={set("business")} placeholder={isCoaching ? "Name, and website or Instagram if you have one" : "What do you do?"} className={inputClass} style={inputStyle} />
          </Field>
        </>
      )}

      {isCoaching && (
        <>
          {coachingQuestions.map((q) => {
            const qIndex = coachingQuestions.findIndex((x) => x.id === q.id);
            const earlierDecline = coachingQuestions.slice(0, qIndex).some((x) => answers[x.id] !== undefined && x.options[answers[x.id]].decline);
            if (earlierDecline) return null;
            return (
              <fieldset key={q.id}>
                <legend className={labelClass} style={{ color: "var(--navy)" }}>{q.label}</legend>
                <div className="space-y-2">
                  {q.options.map((o, i) => (
                    <label key={o.label} className="flex gap-3 items-start rounded-lg px-4 py-3 text-sm cursor-pointer" style={{ ...inputStyle, borderColor: answers[q.id] === i ? "var(--amber)" : "var(--line)" }}>
                      <input type="radio" name={q.id} required checked={answers[q.id] === i} onChange={() => setAnswers({ ...answers, [q.id]: i })} className="mt-0.5" />
                      {o.label}
                    </label>
                  ))}
                </div>
              </fieldset>
            );
          })}

          {declineReason ? (
            <Decline reason={declineReason} />
          ) : (
            <>
              <Field label="Have you taken the Founder Diagnostic? Which system came out weakest?">
                <select required value={form.weakest} onChange={set("weakest")} className={inputClass} style={inputStyle}>
                  <option value="">Select one</option>
                  {weakestSystemOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <Field label="What's the single biggest thing getting in your way right now?" hint="In your own words. This is the answer I read most closely.">
                <textarea required rows={4} value={form.challenge} onChange={set("challenge")} className={`${inputClass} resize-none`} style={inputStyle} />
              </Field>
              <Field label="Three months from now, if this works, what's different in your business and your week?">
                <textarea required rows={3} value={form.outcome} onChange={set("outcome")} className={`${inputClass} resize-none`} style={inputStyle} />
              </Field>
              <Field label="Anything else I should know?" hint="Optional.">
                <textarea rows={2} value={form.other} onChange={set("other")} className={`${inputClass} resize-none`} style={inputStyle} />
              </Field>
            </>
          )}
        </>
      )}

      {type && !isCoaching && (
        <Field label="What would you like to discuss?">
          <textarea required rows={4} value={form.challenge} onChange={set("challenge")} placeholder="The team or audience, dates you have in mind, and what you want them to leave with." className={`${inputClass} resize-none`} style={inputStyle} />
        </Field>
      )}

      {status === "error" && <p className="text-sm" style={{ color: "#b42318" }}>Something went wrong. Please try again.</p>}

      {type && !declineReason && (
        <button type="submit" disabled={status === "loading"} className="w-full py-3.5 rounded-full text-sm font-semibold border-0" style={{ background: "var(--amber)", color: "#fff", opacity: status === "loading" ? 0.7 : 1 }}>
          {status === "loading" ? "Sending..." : isCoaching ? "Send my application" : "Send enquiry"}
        </button>
      )}
    </form>
  );
}
