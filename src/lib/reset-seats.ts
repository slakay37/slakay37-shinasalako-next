/**
 * Reset 3.0 seat count, read from Paystack (no database needed).
 * Counts successful NGN transactions whose metadata productId is "reset-3-ticket".
 */
export const RESET_CAPACITY = 80;

let cache: { sold: number; at: number } | null = null;
const CACHE_MS = 30_000;

export async function countResetSeatsSold(fresh = false): Promise<number> {
  if (!fresh && cache && Date.now() - cache.at < CACHE_MS) return cache.sold;

  let sold = 0;
  for (let page = 1; page <= 50; page++) {
    const res = await fetch(
      `https://api.paystack.co/transaction?status=success&perPage=100&page=${page}&from=2026-12-01T00:00:00.000Z`,
      { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` }, cache: "no-store" }
    );
    if (!res.ok) throw new Error(`Paystack list failed: ${res.status}`);
    const body = await res.json();
    const rows: Array<{ metadata?: unknown }> = body.data || [];
    for (const row of rows) {
      let meta = row.metadata as Record<string, unknown> | string | null | undefined;
      if (typeof meta === "string") {
        try { meta = JSON.parse(meta); } catch { meta = null; }
      }
      if (meta && typeof meta === "object" && meta.productId === "reset-3-ticket") sold++;
    }
    const pageCount = body.meta?.pageCount ?? 1;
    if (page >= pageCount || rows.length === 0) break;
  }

  cache = { sold, at: Date.now() };
  return sold;
}
