import { createHmac, timingSafeEqual } from "crypto";

/**
 * Signed, expiring links for files stored on the site itself (public/dl/...).
 * src/proxy.ts refuses any /dl/ request without a valid, unexpired signature.
 */
const DEFAULT_TTL_SECONDS = 172800; // 48 hours, same as the R2 links

function secret(): string {
  const key = process.env.DOWNLOAD_SIGNING_SECRET || process.env.PAYSTACK_SECRET_KEY;
  if (!key) throw new Error("No signing secret configured");
  return key;
}

function sign(path: string, expires: number): string {
  return createHmac("sha256", secret()).update(`dl:${path}:${expires}`).digest("hex");
}

export function signSiteDownload(path: string, ttlSeconds = DEFAULT_TTL_SECONDS): string {
  const base = (process.env.URL || "https://shinasalako.com").replace(/\/$/, "");
  const expires = Math.floor(Date.now() / 1000) + ttlSeconds;
  return `${base}${path}?e=${expires}&s=${sign(path, expires)}`;
}

export function verifySiteDownload(path: string, e: string | null, s: string | null): boolean {
  if (!e || !s || !/^\d+$/.test(e) || !/^[0-9a-f]{64}$/.test(s)) return false;
  const expires = Number(e);
  if (expires < Math.floor(Date.now() / 1000)) return false;
  let expected: string;
  try {
    expected = sign(path, expires);
  } catch {
    return false;
  }
  return timingSafeEqual(Buffer.from(expected), Buffer.from(s));
}
