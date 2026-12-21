/**
 * 14-Day Founder Systems Challenge, worked out from Paystack (no database).
 *
 * - Day 1 is Monday 25 January 2027. Anyone who pays after that starts the next morning.
 * - The daily emails are sent by netlify/functions/founder-challenge.mts.
 */
export const CHALLENGE_PRODUCT_ID = "founder-challenge-2027-01";
export const CHALLENGE_START = new Date("2027-01-25T06:00:00+01:00");
/** Payments close at 6pm Lagos time on Saturday 6 February 2027. */
export const CHALLENGE_SALES_CLOSE = new Date("2027-02-06T18:00:00+01:00");
export const TRACKER_URL = "https://shinasalako.com/downloads/founder-challenge-tracker.pdf";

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
