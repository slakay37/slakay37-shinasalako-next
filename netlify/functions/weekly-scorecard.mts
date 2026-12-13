/**
 * Founder brand weekly scorecard, emailed to Shina every Friday at 4pm Lagos time.
 * Reads Paystack (CLARITY calls, Reset 3.0 seats, Beyond You places) and the
 * site's own alert emails in Resend (free resource downloads, diagnostics).
 * Standalone on purpose: no imports from the Next.js app.
 */
const DAY = 24 * 60 * 60 * 1000;
const RESET_CAPACITY = 80;

type Tx = { paid_at?: string; amount?: number; metadata?: unknown };
type Mail = { created_at: string; subject?: string; to?: string[]; id: string };

function meta(t: Tx): Record<string, unknown> {
  let m = t.metadata as Record<string, unknown> | string | null | undefined;
  if (typeof m === "string") {
    try { m = JSON.parse(m); } catch { m = null; }
  }
  return m && typeof m === "object" ? m : {};
}

async function paystackSince(fromIso: string): Promise<Tx[]> {
  const out: Tx[] = [];
  for (let page = 1; page <= 50; page++) {
    const res = await fetch(
      `https://api.paystack.co/transaction?status=success&perPage=100&page=${page}&from=${fromIso}`,
      { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } }
    );
    if (!res.ok) throw new Error(`Paystack ${res.status}`);
    const body = await res.json();
    const rows: Tx[] = body.data || [];
    out.push(...rows);
    if (page >= (body.meta?.pageCount ?? 1) || rows.length === 0) break;
  }
  return out;
}

async function alertsSince(since: number): Promise<Mail[]> {
  const out: Mail[] = [];
  let after: string | undefined;
  for (let i = 0; i < 30; i++) {
    const url = `https://api.resend.com/emails?limit=100${after ? `&after=${after}` : ""}`;
    const res = await fetch(url, { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` } });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
    const body = await res.json();
    const rows: Mail[] = body.data || [];
    let older = false;
    for (const r of rows) {
      if (Date.parse(r.created_at) < since) { older = true; continue; }
      out.push(r);
    }
    if (older || !body.has_more || rows.length === 0) break;
    after = rows.at(-1)?.id;
  }
  return out;
}

/** Subscribed contacts in the Founder brand list (RESEND_SEGMENT_ID). Null if it can't be read. */
async function listSize(): Promise<number | null> {
  const seg = process.env.RESEND_SEGMENT_ID;
  if (!seg) return null;
  let count = 0;
  let after: string | undefined;
  try {
    for (let i = 0; i < 100; i++) {
      const url = `https://api.resend.com/segments/${seg}/contacts?limit=100${after ? `&after=${after}` : ""}`;
      const res = await fetch(url, { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` } });
      if (!res.ok) return null;
      const body = await res.json();
      const rows: Array<{ id: string; unsubscribed?: boolean }> = body.data || [];
      count += rows.filter((r) => !r.unsubscribed).length;
      if (!body.has_more || rows.length === 0) break;
      after = rows.at(-1)?.id;
    }
    return count;
  } catch {
    return null;
  }
}

/** Q1 2027 targets (from the Q1 targets doc). */
const Q1 = { reset: 80, beyondYou: 20, list: 1000, diagnostics: 200, clarity: 25, books: 100 };
const Q1_START = Date.parse("2027-01-01T00:00:00+01:00");

const naira = (kobo: number) => `&#8358;${Math.round(kobo / 100).toLocaleString("en-NG")}`;

export default async () => {
  const now = Date.now();
  const weekStart = now - 7 * DAY;
  const to = process.env.RESEND_TO_EMAIL || "hello@shinasalako.com";

  try {
    const [txs, mails, list] = await Promise.all([
      paystackSince("2026-12-01T00:00:00.000Z"),
      alertsSince(weekStart),
      listSize(),
    ]);

    const byProduct = (id: string, sinceMs = 0) =>
      txs.filter((t) => meta(t).productId === id && (!sinceMs || Date.parse(t.paid_at || "") >= sinceMs));

    const resetAll = byProduct("reset-3-ticket");
    const resetWeek = byProduct("reset-3-ticket", weekStart);
    const clarityWeek = byProduct("eos-clarity", weekStart);
    const beyondAll = byProduct("beyond-you-2027-03");
    const beyondWeek = byProduct("beyond-you-2027-03", weekStart);
    const isBook = (t: Tx) => ["eos-book-paperback", "eos-book-ebook"].includes(String(meta(t).productId));
    const booksWeek = txs.filter((t) => isBook(t) && Date.parse(t.paid_at || "") >= weekStart);
    const quarterStart = Math.max(Q1_START, Date.parse("2026-12-01T00:00:00Z"));
    const booksQuarter = txs.filter((t) => isBook(t) && Date.parse(t.paid_at || "") >= quarterStart);
    const clarityQuarter = byProduct("eos-clarity", quarterStart);
    const weekRevenue = [...resetWeek, ...clarityWeek, ...beyondWeek, ...booksWeek].reduce((s, t) => s + Number(t.amount || 0), 0);

    const alerts = mails.filter((m) => (m.to || []).some((a) => a.toLowerCase() === to.toLowerCase()));
    const downloads = alerts.filter((m) => /^Free .+ download: /.test(m.subject || ""));
    const diagnostics = alerts.filter((m) => /^New diagnostic: /.test(m.subject || ""));
    const subscribers = alerts.filter((m) => /^New newsletter subscriber: /.test(m.subject || "") && !/already on the list/.test(m.subject || ""));

    const perKeyword: Record<string, number> = {};
    for (const m of downloads) {
      const k = (m.subject || "").replace(/^Free (.+?) download: .*$/, "$1");
      perKeyword[k] = (perKeyword[k] || 0) + 1;
    }
    const keywordLine = Object.entries(perKeyword)
      .sort((a, b) => b[1] - a[1])
      .map(([k, n]) => `${k} ${n}`)
      .join(", ") || "none this week";

    const resetLeft = Math.max(0, RESET_CAPACITY - resetAll.length);
    const row = (label: string, value: string | number, note = "") =>
      `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee">${label}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;font-weight:bold;text-align:right">${value}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#666;font-size:13px">${note}</td></tr>`;

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:620px">
        <p>Here is the founder brand scorecard for the last 7 days.</p>
        <table style="border-collapse:collapse;width:100%;font-size:14px">
          ${row("Free resource downloads", downloads.length, `weekly target 25 · ${keywordLine}`)}
          ${row("Founder Diagnostics taken", diagnostics.length, "weekly target 15")}
          ${row("New Tuesday Letter subscribers", subscribers.length, "weekly target 15")}
          ${row("CLARITY calls booked this week", clarityWeek.length, "weekly target 2")}
          ${row("CLARITY calls (since 1 Jan)", clarityQuarter.length, `Q1 target ${Q1.clarity}`)}
          ${row("Reset 3.0 seats sold", resetWeek.length, `${resetAll.length} of ${Q1.reset} sold, ${resetLeft} left (target: full by 29 Jan)`)}
          ${row("Beyond You places sold", beyondWeek.length, `${beyondAll.length} of ${Q1.beyondYou} for March (target by 11 Mar)`)}
          ${row("Books sold", booksWeek.length, `${booksQuarter.length} of ${Q1.books} this quarter`)}
          ${row("Founder list size", list ?? "n/a", `target ${Q1.list.toLocaleString("en-NG")} by 31 Mar`)}
          ${row("Paid this week", naira(weekRevenue), "Books, CLARITY, Reset and Beyond You")}
        </table>
        <p style="color:#666;font-size:13px">Sent automatically every Friday from shinasalako.com.</p>
      </div>`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `Shina Salako Website <${process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"}>`,
        to: [to],
        subject: `Weekly scorecard: ${resetAll.length}/${Q1.reset} Reset seats, ${beyondAll.length}/${Q1.beyondYou} Beyond You, list ${list ?? "?"}`,
        html,
      }),
    });
    if (!res.ok) console.error("Scorecard send failed:", res.status, await res.text());
  } catch (err) {
    console.error("Scorecard failed:", err);
  }
  return new Response("ok");
};

// Fridays 15:00 UTC = 4pm Lagos.
export const config = { schedule: "0 15 * * 5" };
