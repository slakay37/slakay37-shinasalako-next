'use client';
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { adMeta, gaEvent, newEventId, trackLead } from "@/lib/track";
import { LAUNCH_KIT, launchItems, launchSystems, lightFor, scoreLaunch } from "@/lib/data/launch-readiness";

type Screen = "intro" | "quiz" | "capture" | "result";

const card = { background: "#fff", boxShadow: "0 20px 60px -20px rgba(20,33,61,0.15)" };
const STORE = "launch_readiness_v1";
const N = launchItems.length;

/** Bars read performance at a glance: red, orange, amber, green. */
function barColor(pct: number) {
  if (pct <= 30) return "#E53935";
  if (pct <= 50) return "#FB8C00";
  if (pct <= 70) return "#F9A825";
  return "#43A047";
}

export default function LaunchReadinessTest() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => new Array(N).fill(null));
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [shown, setShown] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ answers, current }));
    } catch {}
  }, [answers, current]);

  const complete = answers.every((a) => a !== null);
  const result = useMemo(() => (complete ? scoreLaunch(answers as number[]) : null), [answers, complete]);

  // Count the score up when the result appears.
  useEffect(() => {
    if (screen !== "result" || !result) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1800);
      setShown(Math.round(result.score * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [screen, result]);

  function start() {
    // Pick up where the visitor left off if they reloaded mid-test.
    let savedAnswers = answers;
    if (answers.every((a) => a === null)) {
      try {
        const saved = JSON.parse(localStorage.getItem(STORE) || "null");
        if (saved && Array.isArray(saved.answers) && saved.answers.length === N) {
          savedAnswers = saved.answers;
          setAnswers(saved.answers);
        }
      } catch {}
    }
    const firstOpen = savedAnswers.findIndex((a) => a === null);
    if (firstOpen === -1) {
      setScreen("capture");
    } else {
      setCurrent(firstOpen);
      setScreen("quiz");
    }
    gaEvent("launch_test_start");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function pick(value: number) {
    if (busy) return;
    setBusy(true);
    const next = [...answers];
    next[current] = value;
    setAnswers(next);
    setTimeout(() => {
      setBusy(false);
      if (current === N - 1) {
        setScreen("capture");
        gaEvent("launch_test_questions_done");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setCurrent(current + 1);
      }
    }, 350);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!result) return;
    setStatus("loading");
    const leadEventId = newEventId("launch");
    try {
      const res = await fetch("/api/eos/launch-readiness", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, answers, leadEventId, ...adMeta() }),
      });
      if (!res.ok) throw new Error();
      trackLead("launch_readiness", "Lead", leadEventId);
      setStatus("idle");
      setScreen("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  function retake() {
    setAnswers(new Array(N).fill(null));
    setCurrent(0);
    setScreen("intro");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const item = launchItems[current];
  const options: { value: number; text: string; between?: boolean }[] = [
    { value: 1, text: item.guide[0] },
    { value: 2, text: "Somewhere between these two", between: true },
    { value: 3, text: item.guide[1] },
    { value: 4, text: "Somewhere between these two", between: true },
    { value: 5, text: item.guide[2] },
  ];

  return (
    <div>
      {/* INTRO */}
      {screen === "intro" && (
        <div className="max-w-[720px] mx-auto text-center rounded-xl p-8 md:p-12" style={card}>
          <span className="inline-block text-[0.7rem] font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-4" style={{ background: "var(--amber)", color: "#fff" }}>
            Free · About 6 minutes
          </span>
          <h2 className="font-bold mb-3" style={{ fontSize: "clamp(2rem, 4.5vw, 2.8rem)", color: "var(--navy)", lineHeight: 1.15 }}>
            The Launch Readiness Test
          </h2>
          <p className="mb-6" style={{ color: "var(--ink-soft)", fontSize: "1.05rem" }}>
            For founders before launch. Answer each question honestly, choosing the description closest to where you are today, not where you hope to be.
          </p>
          <div className="flex justify-center gap-8 flex-wrap mb-6">
            {[
              { num: "25", label: "questions" },
              { num: "5", label: "systems scored" },
              { num: "5", label: "must-haves" },
            ].map((m) => (
              <div key={m.label} className="text-center">
                <div className="font-bold text-3xl" style={{ color: "var(--amber)", fontFamily: "var(--font-outfit), sans-serif" }}>{m.num}</div>
                <div className="text-sm mt-1" style={{ color: "var(--muted)" }}>{m.label}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-7 text-left">
            {launchSystems.map((s) => (
              <div key={s.id} className="rounded-lg px-3 py-2.5" style={{ background: "var(--cream)" }}>
                <div className="text-sm font-bold" style={{ color: "var(--navy)" }}>{s.id.replace(" OS", "")}</div>
                <div className="text-xs" style={{ color: "var(--muted)" }}>{s.name}</div>
              </div>
            ))}
          </div>
          <button onClick={start} className="px-8 py-3.5 rounded text-sm font-semibold border-0" style={{ background: "var(--navy)", color: "#fff", cursor: "pointer" }}>
            {answers.some((a) => a !== null) ? "Continue the test →" : "Start the test →"}
          </button>
          <p className="text-sm mt-4" style={{ color: "var(--muted)" }}>
            No login. No credit card. At the end you get your score, your red, amber and green items, and the full kit by email.
          </p>
        </div>
      )}

      {/* QUIZ */}
      {screen === "quiz" && (
        <>
          <div className="mb-6 max-w-[480px] mx-auto">
            <div className="h-1 rounded-full overflow-hidden" style={{ background: "var(--line)" }}>
              <div className="h-full rounded-full transition-all duration-300" style={{ width: `${((current + 1) / N) * 100}%`, background: "linear-gradient(90deg, var(--amber) 0%, #e89456 100%)" }} />
            </div>
            <p className="text-center text-xs font-semibold tracking-wide mt-2" style={{ color: "var(--muted)" }}>
              Question {current + 1} of {N}
            </p>
          </div>
          <div className="max-w-[720px] mx-auto rounded-xl p-6 md:p-10" style={card}>
            <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--amber)" }}>
              {item.system} · {launchSystems.find((s) => s.id === item.system)?.name}
              {item.mustHave && <span style={{ color: "var(--navy)" }}> · ★ Must-have</span>}
            </p>
            <p className="text-sm font-semibold mb-2" style={{ color: "var(--muted)" }}>{item.name}</p>
            <h2 className="font-bold mb-6" style={{ fontSize: "clamp(1.4rem, 3vw, 1.85rem)", lineHeight: 1.3, color: "var(--navy)" }}>
              {item.question}
            </h2>
            <div className="flex flex-col gap-2.5">
              {options.map((o) => {
                const selected = answers[current] === o.value;
                return (
                  <button
                    key={o.value}
                    onClick={() => pick(o.value)}
                    className="text-left w-full transition-all"
                    style={{
                      padding: o.between ? "0.6rem 1.1rem" : "1rem 1.2rem",
                      minHeight: 44,
                      background: selected ? "var(--navy)" : o.between ? "transparent" : "#fff",
                      border: selected ? "2px solid var(--navy)" : o.between ? "2px dashed var(--line)" : "2px solid var(--line)",
                      borderRadius: 8,
                      color: selected ? "var(--cream)" : o.between ? "var(--muted)" : "var(--ink)",
                      fontSize: o.between ? "0.9rem" : "1rem",
                      lineHeight: 1.45,
                      textAlign: o.between ? "center" : "left",
                      cursor: "pointer",
                    }}
                  >
                    {o.text}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between items-center mt-6 gap-3">
              <button
                onClick={() => current > 0 && setCurrent(current - 1)}
                disabled={current === 0}
                className="text-sm bg-transparent border-0"
                style={{ color: "var(--muted)", cursor: current === 0 ? "not-allowed" : "pointer", opacity: current === 0 ? 0.3 : 1, minHeight: 44 }}
              >
                ← Back
              </button>
              <p className="text-xs" style={{ color: "var(--muted)" }}>Tap the answer closest to the truth today.</p>
            </div>
          </div>
        </>
      )}

      {/* CAPTURE */}
      {screen === "capture" && (
        <div className="max-w-[620px] mx-auto rounded-xl p-6 md:p-10" style={card}>
          <span className="inline-block text-[0.7rem] font-bold uppercase px-3 py-1 rounded-full mb-4" style={{ background: "#5a8f3a", color: "#fff" }}>
            All 25 answered
          </span>
          <h2 className="font-bold mb-2" style={{ fontSize: "1.8rem", color: "var(--navy)", lineHeight: 1.2 }}>
            Your result is ready. Where should we send it?
          </h2>
          <p className="mb-5" style={{ color: "var(--ink-soft)" }}>
            You will see your score on the next screen. We will also email you a copy, with the full Launch Readiness Kit:
          </p>
          <ul className="mb-6 text-sm space-y-2" style={{ color: "var(--ink-soft)" }}>
            {[
              "The scoring spreadsheet, to retest in 30, 60 and 90 days and watch the colours change",
              "The scoring guide: what a 1, a 3 and a 5 look like for every question",
              "The startup checklist: 75 practical checks, plus setting up properly in Nigeria",
            ].map((t) => (
              <li key={t} className="flex gap-2.5">
                <span className="mt-1.5 inline-block w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--amber)" }} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <form onSubmit={submit}>
            <label htmlFor="lr-name" className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>Your first name</label>
            <input
              id="lr-name"
              type="text"
              required
              autoComplete="given-name"
              placeholder="What should we call you?"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg outline-none mb-4"
              style={{ border: "1px solid var(--line)", background: "#fff", color: "var(--ink)", fontSize: 16 }}
            />
            <label htmlFor="lr-email" className="block text-sm font-semibold mb-1.5" style={{ color: "var(--navy)" }}>Email</label>
            <input
              id="lr-email"
              type="email"
              required
              autoComplete="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg outline-none mb-5"
              style={{ border: "1px solid var(--line)", background: "#fff", color: "var(--ink)", fontSize: 16 }}
            />
            {status === "error" && <p className="text-sm mb-3" style={{ color: "#c53030" }}>Something went wrong. Please check your email address and try again.</p>}
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-3.5 rounded text-sm font-semibold border-0"
              style={{ background: "var(--navy)", color: "#fff", opacity: status === "loading" ? 0.7 : 1, cursor: "pointer" }}
            >
              {status === "loading" ? "Preparing your result..." : "Show my result and send the kit →"}
            </button>
            <p className="text-xs text-center mt-3" style={{ color: "var(--muted)" }}>
              You will also get the Tuesday founder letter. No spam. Unsubscribe anytime.
            </p>
          </form>
          <button
            onClick={() => { setCurrent(N - 1); setScreen("quiz"); }}
            className="block mx-auto mt-5 text-sm bg-transparent border-0"
            style={{ color: "var(--muted)", cursor: "pointer", minHeight: 44 }}
          >
            ← Change an answer
          </button>
        </div>
      )}

      {/* RESULT */}
      {screen === "result" && result && (
        <div className="max-w-[760px] mx-auto">
          <div className="rounded-xl p-6 md:p-10 mb-6" style={{ background: "var(--navy-dark)", color: "#fff" }}>
            <p className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: "var(--amber)" }}>
              Your Launch Readiness result{name ? `, ${name.trim().split(/\s+/)[0]}` : ""}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="relative flex-shrink-0" style={{ width: 150, height: 150 }}>
                <svg width="150" height="150" viewBox="0 0 150 150" style={{ transform: "rotate(-90deg)" }} aria-hidden="true">
                  <circle cx="75" cy="75" r="64" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="11" />
                  <circle
                    cx="75" cy="75" r="64" fill="none" strokeWidth="11" strokeLinecap="round"
                    stroke={result.band.color === "#C62828" ? "#EF5350" : result.band.color}
                    strokeDasharray={402.1}
                    strokeDashoffset={402.1 * (1 - shown / 100)}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-bold" style={{ fontSize: 44, lineHeight: 1, fontFamily: "var(--font-outfit), sans-serif" }}>{shown}</span>
                  <span className="text-[11px] tracking-widest mt-1" style={{ color: "rgba(235,243,251,0.7)" }}>OUT OF 100</span>
                </div>
              </div>
              <div>
                <span className="inline-block text-sm font-bold px-4 py-1.5 rounded-full mb-3" style={{ background: result.band.color, color: "#fff" }}>
                  {result.band.name}
                </span>
                <p className="leading-relaxed" style={{ color: "rgba(235,243,251,0.9)" }}>{result.band.advice}</p>
              </div>
            </div>
            {result.mustRed.length > 0 && (
              <div className="rounded-lg p-4 mt-6 text-sm leading-relaxed" style={{ background: "rgba(255,107,0,0.12)", border: "1px solid rgba(255,107,0,0.45)", color: "#FFE1CC" }}>
                <strong>Must-have in the red: {result.mustRed.map((m) => m.name).join(", ")}.</strong>{" "}
                These are the gaps that most often sink a new business, so your result stays at &ldquo;Not yet&rdquo; until{" "}
                {result.mustRed.length > 1 ? "they are" : "it is"} at least amber, whatever your total.
              </div>
            )}
          </div>

          <div className="rounded-xl p-6 md:p-8 mb-6" style={card}>
            <h3 className="font-bold text-xl mb-1" style={{ color: "var(--navy)" }}>Your five systems</h3>
            <p className="text-sm mb-5" style={{ color: "var(--muted)" }}>Customers and money carry the most weight, because that is where most new businesses fail.</p>
            {result.systems.map((s) => (
              <div key={s.id} className="mb-4">
                <div className="flex justify-between items-baseline gap-3">
                  <p className="text-sm"><strong style={{ color: "var(--navy)" }}>{s.id}</strong> <span style={{ color: "var(--muted)" }}>{s.name}</span></p>
                  <p className="font-bold" style={{ color: "var(--navy)" }}>{s.pct}%</p>
                </div>
                <div className="h-2.5 rounded-full overflow-hidden mt-1.5" style={{ background: "var(--cream)" }}>
                  <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${s.pct}%`, background: barColor(s.pct) }} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {[
              { title: "Your biggest gaps", color: "#C62828", list: result.gaps.slice(0, 3), empty: "No reds or ambers. Keep checking these as you grow." },
              { title: "Your strengths", color: "#2E7D32", list: result.strengths.slice(0, 3), empty: "No greens yet. Every item you move to green becomes a strength." },
            ].map((col) => (
              <div key={col.title} className="rounded-xl p-5" style={card}>
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: col.color }}>{col.title}</p>
                {col.list.length ? (
                  col.list.map((x) => (
                    <div key={x.name} className="flex gap-2.5 py-2" style={{ borderTop: "1px solid #eef1f5" }}>
                      <span className="mt-1.5 inline-block w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: lightFor(x.score).color }} />
                      <div>
                        <p className="text-sm" style={{ color: "var(--ink)" }}>{x.name}{x.mustHave ? " ★" : ""}</p>
                        <p className="text-xs" style={{ color: "var(--muted)" }}>{x.system}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm" style={{ color: "var(--muted)" }}>{col.empty}</p>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-xl p-6 md:p-8 mb-6" style={card}>
            <h3 className="font-bold text-xl mb-1" style={{ color: "var(--navy)" }}>
              {result.gaps.length ? "What to fix first" : "What to strengthen next"}
            </h3>
            <p className="text-sm mb-5" style={{ color: "var(--muted)" }}>
              {result.gaps.length
                ? "Start here. Each of these is a practical step you can take this month."
                : "Nothing is red or amber. Keep these strong as you launch."}
            </p>
            {(result.gaps.length ? result.gaps.slice(0, 3) : result.strengths.slice(-2)).map((x) => (
              <div key={x.name} className="rounded-lg p-5 mb-3" style={{ background: "#fff", border: "1px solid #e3e8ef", borderLeft: "4px solid var(--amber)" }}>
                <p className="font-bold" style={{ color: "var(--navy)" }}>{x.name}{x.mustHave ? " ★" : ""}</p>
                <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>{x.system} · {lightFor(x.score).label} today</p>
                <ul className="list-disc pl-5 text-sm space-y-1" style={{ color: "var(--ink-soft)" }}>
                  {x.checks.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-xl p-6 md:p-8 mb-6" style={{ ...card, border: "2px solid var(--amber)" }}>
            <span className="inline-block text-[0.7rem] font-bold uppercase px-3 py-1 rounded-full mb-3" style={{ background: "var(--amber)", color: "#fff" }}>
              Your kit · also in your inbox
            </span>
            <h3 className="font-bold text-lg mb-4" style={{ color: "var(--navy)" }}>The Launch Readiness Kit</h3>
            <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
              {[
                { href: LAUNCH_KIT.spreadsheet, label: "Scoring spreadsheet (Excel)" },
                { href: LAUNCH_KIT.guide, label: "Scoring guide (PDF)" },
                { href: LAUNCH_KIT.checklist, label: "Startup checklist (PDF)" },
              ].map((d) => (
                <a key={d.href} href={d.href} download className="px-5 py-3 rounded text-sm font-semibold text-center" style={{ border: "1.5px solid var(--navy)", color: "var(--navy)" }}>
                  ↓ {d.label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-lg p-6 md:p-8 text-center mb-6" style={{ background: "var(--navy)", color: "var(--cream)", borderTop: "4px solid var(--amber)" }}>
            <span className="inline-block text-[0.7rem] font-bold uppercase px-3 py-1 rounded-full mb-3" style={{ background: "var(--amber)", color: "#fff" }}>
              Your next step
            </span>
            <h3 className="text-xl mb-3" style={{ color: "var(--cream)" }}>Turn your gaps into a 90-day plan</h3>
            <p className="text-sm mb-5 max-w-md mx-auto" style={{ color: "rgba(235,243,251,0.85)" }}>
              A low score is not a verdict on you. It is a list of what to fix before your money is at risk. Book a CLARITY call:
              45 minutes one-to-one with Shina to agree what to fix first and in what order.{" "}
              <strong style={{ color: "var(--cream)" }}>₦25,000</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/entrepreneur-os/clarity" className="px-6 py-3 rounded text-sm font-semibold" style={{ background: "var(--amber)", color: "#fff" }}>
                Book a CLARITY call →
              </Link>
              <Link href="/entrepreneur-os/book" className="px-6 py-3 rounded text-sm font-semibold" style={{ background: "transparent", color: "#e89456", border: "1.5px solid #e89456" }}>
                Get the book
              </Link>
            </div>
            <p className="text-xs mt-5" style={{ color: "rgba(235,243,251,0.7)" }}>
              Already trading? <Link href="/entrepreneur-os/diagnostic" style={{ color: "#e89456" }}>Take the free Founder Diagnostic</Link> instead.
            </p>
          </div>

          <div className="text-center">
            <button onClick={retake} className="text-sm bg-transparent border-0" style={{ color: "var(--muted)", cursor: "pointer", minHeight: 44 }}>
              Retake the test
            </button>
            <p className="text-xs mt-4 max-w-lg mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
              This test is a self-assessment to help you see where you stand. It is not financial, legal or tax advice, and a high score
              does not guarantee results. Confirm registration, tax and licence questions with a qualified lawyer or accountant.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
