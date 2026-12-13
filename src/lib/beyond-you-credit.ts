/**
 * Beyond You pricing, worked out on the server from Paystack (no database).
 * A founder whose email paid for a CLARITY call in the last CLARITY_CREDIT_WINDOW_DAYS
 * pays ₦25,000 less, once; a Reset 3.0 ticket holder pays ₦50,000 less, once. The window is a little longer than the "14 days after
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

/** Reset 3.0 tickets count towards Beyond You until 14 days after the event (Sat 30 Jan 2027). */
export const RESET_CREDIT = 50000;
export const RESET_CREDIT_UNTIL = new Date("2027-02-13T23:59:59+01:00");

export type CreditType = "clarity" | "reset";
export const CREDIT_AMOUNTS: Record<CreditType, number> = { clarity: CLARITY_CREDIT, reset: RESET_CREDIT };

/**
 * The best unused credit this email has, if any. Credits don't stack: a founder
 * with both gets the larger (Reset). Any Paystack error counts as no credit.
 */
export async function bestCredit(email: string): Promise<CreditType | null> {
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

    const hasReset =
      Date.now() <= RESET_CREDIT_UNTIL.getTime() && rows.some((r) => meta(r).productId === "reset-3-ticket");
    if (hasReset && !used("reset")) return "reset";

    const cutoff = Date.now() - CLARITY_CREDIT_WINDOW_DAYS * 24 * 60 * 60 * 1000;
    const recentClarity = rows.some(
      (r) => meta(r).productId === "eos-clarity" && r.paid_at && new Date(r.paid_at).getTime() >= cutoff
    );
    if (recentClarity && !used("clarity")) return "clarity";
    return null;
  } catch {
    return null;
  }
}

export async function beyondYouPrice(
  email: string
): Promise<{ amountNaira: number; credit: boolean; creditType: CreditType | null; creditNaira: number }> {
  const full = getProduct(BEYOND_YOU_PRODUCT_ID)!.amountNaira;
  const creditType = await bestCredit(email);
  const creditNaira = creditType ? CREDIT_AMOUNTS[creditType] : 0;
  return { amountNaira: full - creditNaira, credit: !!creditType, creditType, creditNaira };
}
