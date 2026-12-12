/**
 * Beyond You pricing, worked out on the server from Paystack (no database).
 * A founder whose email paid for a CLARITY call in the last CLARITY_CREDIT_WINDOW_DAYS
 * pays ₦25,000 less, once. The window is a little longer than the "14 days after
 * the call" promise, because the call usually happens a few days after payment.
 */
import { getProduct } from "@/lib/registry";
import { CLARITY_CREDIT } from "@/lib/data/beyond-you";

export const BEYOND_YOU_PRODUCT_ID = "beyond-you-2027-03";
export const CLARITY_CREDIT_WINDOW_DAYS = 21;
/** Payments close an hour before the first session: 6pm Lagos time, Thursday 11 March 2027. */
export const BEYOND_YOU_SALES_CLOSE = new Date("2027-03-11T18:00:00+01:00");

type Row = { paid_at?: string; metadata?: unknown };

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

/** True when this email has an unused CLARITY credit. Any Paystack error counts as no credit. */
export async function hasClarityCredit(email: string): Promise<boolean> {
  try {
    const c = await paystack(`/customer/${encodeURIComponent(email.trim().toLowerCase())}`);
    if (!c.ok) return false;
    const customerId = (await c.json())?.data?.id;
    if (!customerId) return false;

    const t = await paystack(`/transaction?customer=${customerId}&status=success&perPage=100`);
    if (!t.ok) return false;
    const rows: Row[] = (await t.json())?.data || [];

    const cutoff = Date.now() - CLARITY_CREDIT_WINDOW_DAYS * 24 * 60 * 60 * 1000;
    const recentClarity = rows.some(
      (r) => meta(r).productId === "eos-clarity" && r.paid_at && new Date(r.paid_at).getTime() >= cutoff
    );
    const creditUsed = rows.some((r) => meta(r).productId === BEYOND_YOU_PRODUCT_ID && meta(r).clarityCredit === "yes");
    return recentClarity && !creditUsed;
  } catch {
    return false;
  }
}

export async function beyondYouPrice(email: string): Promise<{ amountNaira: number; credit: boolean }> {
  const full = getProduct(BEYOND_YOU_PRODUCT_ID)!.amountNaira;
  const credit = await hasClarityCredit(email);
  return { amountNaira: credit ? full - CLARITY_CREDIT : full, credit };
}
