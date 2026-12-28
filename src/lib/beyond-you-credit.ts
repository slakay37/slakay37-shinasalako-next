/**
 * Beyond You pricing, worked out on the server from Paystack (no database).
 * A founder whose email paid for a CLARITY call in the last CLARITY_CREDIT_WINDOW_DAYS
 * pays ₦25,000 less, once; a Reset 3.0 ticket holder pays what the ticket cost less (₦50,000 at full price), once. The window is a little longer than the "14 days after
 * the call" promise, because the call usually happens a few days after payment.
 */
import { getProduct } from "@/lib/registry";
import { CLARITY_CREDIT } from "@/lib/data/beyond-you";

export const BEYOND_YOU_PRODUCT_ID = "beyond-you-2027-03";
/** A manager or business partner joining a founder who has paid: ₦100,000, up to TEAM_MAX per founder. */
export const BEYOND_YOU_TEAM_PRODUCT_ID = "beyond-you-team-2027-03";
export const TEAM_MAX = 2;
export const CLARITY_CREDIT_WINDOW_DAYS = 21;
/** Payments close an hour before the first session: 6pm Lagos time, Thursday 11 March 2027. */
export const BEYOND_YOU_SALES_CLOSE = new Date("2027-03-11T18:00:00+01:00");

type Row = { paid_at?: string; amount?: number; metadata?: unknown };

function meta(row: Row): Record<string, unknown> {
  let m = row.metadata as Record<string, unknown> | string | null | undefined;
  if (typeof m === "string") {
    try { m = JSON.parse(m); } catch { m = null; }
  }
  return m && typeof m === "object" ? m : {};
}

async function paystack(path: string) {
  return fetch(`https://api.paystack.co${path}`, {
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
    cache: "no-store",
  });
}

/**
 * Reset 3.0 tickets count towards Beyond You until 14 days after the event (Sat 30 Jan 2027).
 * The credit is what the ticket actually cost: ₦50,000 at full price, less if a discount code was used.
 */
export const RESET_CREDIT = 50000;
export const RESET_CREDIT_UNTIL = new Date("2027-02-13T23:59:59+01:00");

export type CreditType = "clarity" | "reset";
export const CREDIT_AMOUNTS: Record<CreditType, number> = { clarity: CLARITY_CREDIT, reset: RESET_CREDIT };

/**
 * The best unused credit this email has, if any. Credits don't stack: a founder
 * with both gets the larger. Any Paystack error counts as no credit.
 */
export async function bestCredit(email: string): Promise<{ type: CreditType; naira: number } | null> {
  try {
    const c = await paystack(`/customer/${encodeURIComponent(email.trim().toLowerCase())}`);
    if (!c.ok) return null;
    const customerId = (await c.json())?.data?.id;
    if (!customerId) return null;

    const t = await paystack(`/transaction?customer=${customerId}&status=success&perPage=100`);
    if (!t.ok) return null;
    const rows: Row[] = (await t.json())?.data || [];

    const used = (type: CreditType) =>
      rows.some((r) => {
        const m = meta(r);
        if (m.productId !== BEYOND_YOU_PRODUCT_ID) return false;
        return m.creditType === type || (type === "clarity" && m.clarityCredit === "yes");
      });

    const options: { type: CreditType; naira: number }[] = [];
    if (Date.now() <= RESET_CREDIT_UNTIL.getTime() && !used("reset")) {
      const paidForReset = rows
        .filter((r) => meta(r).productId === "reset-3-ticket")
        .map((r) => Math.min(RESET_CREDIT, Math.round(Number(r.amount || 0) / 100)));
      if (paidForReset.length) options.push({ type: "reset", naira: Math.max(...paidForReset) });
    }

    const cutoff = Date.now() - CLARITY_CREDIT_WINDOW_DAYS * 24 * 60 * 60 * 1000;
    const recentClarity = rows.some(
      (r) => meta(r).productId === "eos-clarity" && r.paid_at && new Date(r.paid_at).getTime() >= cutoff
    );
    if (recentClarity && !used("clarity")) options.push({ type: "clarity", naira: CLARITY_CREDIT });

    // Credits don't stack: the larger one wins.
    options.sort((a, b) => b.naira - a.naira);
    return options[0] ?? null;
  } catch {
    return null;
  }
}

export async function beyondYouPrice(
  email: string
): Promise<{ amountNaira: number; credit: boolean; creditType: CreditType | null; creditNaira: number }> {
  const full = getProduct(BEYOND_YOU_PRODUCT_ID)!.amountNaira;
  const best = await bestCredit(email);
  const creditType = best?.type ?? null;
  const creditNaira = best?.naira ?? 0;
  return { amountNaira: full - creditNaira, credit: !!creditType, creditType, creditNaira };
}

/**
 * For a team place: has this founder email paid for Beyond You, and how many
 * team places already name it? Reads Paystack (no database). Throws on a Paystack error.
 */
export async function founderTeamStatus(founderEmail: string): Promise<{ founderPaid: boolean; teamCount: number }> {
  const want = founderEmail.trim().toLowerCase();
  let founderPaid = false;
  let teamCount = 0;
  for (let page = 1; page <= 50; page++) {
    const res = await paystack(`/transaction?status=success&perPage=100&page=${page}&from=2026-12-01T00:00:00.000Z`);
    if (!res.ok) throw new Error(`Paystack list failed: ${res.status}`);
    const body = await res.json();
    const rows: Array<Row & { customer?: { email?: string } }> = body.data || [];
    for (const r of rows) {
      const m = meta(r);
      if (m.productId === BEYOND_YOU_PRODUCT_ID && String(r.customer?.email || "").toLowerCase() === want) founderPaid = true;
      if (m.productId === BEYOND_YOU_TEAM_PRODUCT_ID && String(m.founderEmail || "").toLowerCase() === want) teamCount++;
    }
    const pageCount = body.meta?.pageCount ?? 1;
    if (page >= pageCount || rows.length === 0) break;
  }
  return { founderPaid, teamCount };
}
