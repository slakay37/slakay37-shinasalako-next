/**
 * 14-Day Founder Systems Challenge, worked out from Paystack (no database).
 *
 * - Day 1 is Monday 25 January 2027. Anyone who pays after that starts the next morning.
 * - The daily emails are sent by netlify/functions/founder-challenge.mts.
 * - The ₦5,000 fee counts towards one CLARITY call booked by 28 February 2027.
 */
export const CHALLENGE_PRODUCT_ID = "founder-challenge-2027-01";
export const CHALLENGE_START = new Date("2027-01-25T06:00:00+01:00");
/** Payments close at 6pm Lagos time on Saturday 6 February 2027. */
export const CHALLENGE_SALES_CLOSE = new Date("2027-02-06T18:00:00+01:00");
export const CHALLENGE_CLARITY_CREDIT = 5000;
export const CHALLENGE_CREDIT_UNTIL = new Date("2027-02-28T23:59:59+01:00");
export const TRACKER_URL = "https://shinasalako.com/downloads/founder-challenge-tracker.pdf";

type Row = { metadata?: unknown };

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
 * True when this email paid for the challenge and has not yet used the credit
 * on a CLARITY call, and the credit has not expired. Any Paystack error counts as no credit.
 */
export async function hasChallengeCredit(email: string): Promise<boolean> {
  if (Date.now() > CHALLENGE_CREDIT_UNTIL.getTime()) return false;
  try {
    const c = await paystack(`/customer/${encodeURIComponent(email.trim().toLowerCase())}`);
    if (!c.ok) return false;
    const customerId = (await c.json())?.data?.id;
    if (!customerId) return false;
    const t = await paystack(`/transaction?customer=${customerId}&status=success&perPage=100`);
    if (!t.ok) return false;
    const rows: Row[] = (await t.json())?.data || [];
    const joined = rows.some((r) => meta(r).productId === CHALLENGE_PRODUCT_ID);
    const used = rows.some((r) => meta(r).productId === "eos-clarity" && meta(r).challengeCredit === "yes");
    return joined && !used;
  } catch {
    return false;
  }
}

/** The morning this person's Day 1 email arrives. */
export function challengeDayOne(paidAt: Date): Date {
  if (paidAt.getTime() < CHALLENGE_START.getTime() - 60 * 60 * 1000) return CHALLENGE_START;
  // Paid on or after the start: Day 1 is the next morning at 6am Lagos time.
  const lagos = new Date(paidAt.getTime() + 60 * 60 * 1000);
  const next = Date.UTC(lagos.getUTCFullYear(), lagos.getUTCMonth(), lagos.getUTCDate() + 1, 5, 0, 0);
  return new Date(next);
}

export function formatLagosDay(d: Date): string {
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Africa/Lagos" });
}
