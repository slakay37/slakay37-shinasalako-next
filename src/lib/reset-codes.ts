/**
 * Reset 3.0 discount codes. Each code is for one group, so the team alert shows
 * who used which, and one code can be stopped by deleting its line here.
 * A code brings the ticket from ₦50,000 to RESET_CODE_PRICE, with no seat limit,
 * until the end of the event day.
 */
export const RESET_CODES: Record<string, string> = {
  CHURCH30: "Church members",
  ALUMNI: "Past attendees",
};
export const RESET_CODE_PRICE = 20000;
export const RESET_CODES_UNTIL = new Date("2027-01-30T23:59:59+01:00");

export function normaliseCode(raw: unknown): string {
  return String(raw ?? "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 30);
}

/** The code if it is valid right now, otherwise null. */
export function validResetCode(raw: unknown, now = Date.now()): string | null {
  const code = normaliseCode(raw);
  if (!code || !(code in RESET_CODES)) return null;
  return now <= RESET_CODES_UNTIL.getTime() ? code : null;
}
