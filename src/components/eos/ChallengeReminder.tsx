'use client';
import { useState } from "react";
import { adMeta, newEventId, trackLead } from "@/lib/track";

/** For challenge visitors who are not ready to pay today: a reminder before it starts. */
export default function ChallengeReminder() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const leadEventId = newEventId("remind");
    try {
      const res = await fetch("/api/eos/challenge-reminder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, leadEventId, ...adMeta() }),
      });
      if (!res.ok) throw new Error();
      trackLead("challenge_reminder", "Lead", leadEventId);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-lg p-6 text-center" style={{ background: "#fff", border: "1px solid var(--line)" }}>
        <p className="font-serif text-xl mb-2" style={{ color: "var(--navy)" }}>Your reminder is set.</p>
        <p className="text-sm" style={{ color: "var(--ink-soft)" }}>
          Check your inbox for a free first step. I&rsquo;ll remind you on Saturday 9 January, before the challenge starts.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg p-6" style={{ background: "#fff", border: "1px dashed var(--line)" }}>
      <p className="font-serif text-xl mb-1" style={{ color: "var(--navy)" }}>Not ready to join today?</p>
      <p className="text-sm mb-4" style={{ color: "var(--ink-soft)" }}>
        Get a reminder before it starts on 11 January, plus a free first step you can take this week.
      </p>
      <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2">
        <input
          id="remind-name"
          type="text"
          required
          autoComplete="given-name"
          placeholder="First name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full sm:w-36 px-4 py-3 rounded-lg outline-none"
          style={{ border: "1px solid var(--line)", background: "#fff", color: "var(--ink)", fontSize: 16 }}
        />
        <input
          id="remind-email"
          type="email"
          required
          autoComplete="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full flex-1 px-4 py-3 rounded-lg outline-none"
          style={{ border: "1px solid var(--line)", background: "#fff", color: "var(--ink)", fontSize: 16 }}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-5 py-3 rounded-lg text-sm font-semibold border-0 whitespace-nowrap"
          style={{ background: "var(--navy)", color: "#fff", opacity: status === "loading" ? 0.7 : 1, cursor: "pointer" }}
        >
          {status === "loading" ? "Saving..." : "Remind me"}
        </button>
      </form>
      {status === "error" && <p className="text-sm mt-2" style={{ color: "#c53030" }}>Something went wrong. Please check your email and try again.</p>}
      <p className="text-xs mt-2" style={{ color: "var(--muted)" }}>You will also get the Tuesday founder letter. Unsubscribe anytime.</p>
    </div>
  );
}
