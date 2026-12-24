import { createHash } from "crypto";

/**
 * Meta Conversions API: tell Meta about a completed payment from the server.
 *
 * The browser Pixel only loads after a visitor accepts cookies, so most phone
 * visitors are invisible to Meta and paid sales never reach Ads Manager. This
 * sends the Purchase from the Paystack webhook instead, with the buyer's email
 * and phone hashed (SHA-256) before they leave our server.
 *
 * - Skipped when the buyer clicked Decline on the cookie notice.
 * - Uses the Paystack reference as event_id, so a Purchase also sent by the
 *   browser Pixel for the same payment is counted once, not twice.
 * - Never throws, and gives up after 4 seconds, so it can't hold up delivery.
 *
 * Needs META_CAPI_TOKEN (Events Manager > Settings > Conversions API).
 * Optional META_TEST_EVENT_CODE shows events under Test events while checking.
 */

export const META_PIXEL_ID = "1809077643687073";

const sha = (v: string) => createHash("sha256").update(v).digest("hex");

/** Nigerian numbers: 0803... -> 234803..., digits only. */
function normalisePhone(raw: string): string | null {
  let d = String(raw || "").replace(/\D/g, "");
  if (!d) return null;
  if (d.startsWith("0")) d = "234" + d.slice(1);
  return d.length >= 10 ? d : null;
}

type PaystackCharge = {
  reference?: string;
  amount?: number;
  currency?: string;
  paid_at?: string;
  customer?: { email?: string; phone?: string | null };
  metadata?: Record<string, unknown>;
};

export async function sendMetaPurchase(charge: PaystackCharge): Promise<void> {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) return;

  try {
    const m = (charge.metadata || {}) as Record<string, unknown>;
    const str = (k: string) => (typeof m[k] === "string" ? (m[k] as string) : "");

    if (str("trackConsent") === "denied") return;

    const email = String(charge.customer?.email || "").trim().toLowerCase();
    const phone = normalisePhone(str("phone") || String(charge.customer?.phone || ""));
    const firstName = str("name").trim().split(/\s+/)[0]?.toLowerCase() || "";

    const userData: Record<string, unknown> = {};
    if (email) userData.em = [sha(email)];
    if (phone) userData.ph = [sha(phone)];
    if (firstName) userData.fn = [sha(firstName)];
    userData.country = [sha("ng")];
    if (str("trackIp") && str("trackIp") !== "unknown") userData.client_ip_address = str("trackIp");
    if (str("trackUa")) userData.client_user_agent = str("trackUa");
    if (str("trackFbp")) userData.fbp = str("trackFbp");
    if (str("trackFbc")) userData.fbc = str("trackFbc");

    const paidAt = Date.parse(charge.paid_at || "") || Date.now();
    const event = {
      event_name: "Purchase",
      event_time: Math.floor(paidAt / 1000),
      event_id: String(charge.reference || ""),
      action_source: "website",
      event_source_url: str("trackUrl") || "https://shinasalako.com",
      user_data: userData,
      custom_data: {
        currency: String(charge.currency || "NGN"),
        value: Number(charge.amount || 0) / 100,
        content_name: str("productId") || str("product"),
        content_ids: [str("productId") || str("product")].filter(Boolean),
        content_type: "product",
      },
    };

    const body: Record<string, unknown> = { data: [event] };
    if (process.env.META_TEST_EVENT_CODE) body.test_event_code = process.env.META_TEST_EVENT_CODE;

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      }
    ).finally(() => clearTimeout(timer));

    if (!res.ok) {
      console.error("Meta CAPI:", res.status, (await res.text().catch(() => "")).slice(0, 300));
    }
  } catch (err) {
    console.error("Meta CAPI failed:", err);
  }
}

/** Read Meta's first-party cookies from a request (present only if the visitor accepted cookies). */
export function metaCookies(req: Request): { fbp?: string; fbc?: string } {
  const cookie = req.headers.get("cookie") || "";
  const get = (name: string) => cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`))?.[1];
  return { fbp: get("_fbp"), fbc: get("_fbc") };
}

/**
 * A lead (e.g. Founder Diagnostic sign-up) reported from the server, so ad sets
 * optimising for leads see sign-ups from visitors who never answered the cookie notice.
 * eventId matches the browser Pixel's Lead event, so Meta counts it once.
 */
export async function sendMetaLead(
  req: Request,
  lead: { email: string; name?: string; eventId: string; consent?: string; fbclid?: string; contentName: string }
): Promise<void> {
  const token = process.env.META_CAPI_TOKEN;
  if (!token || lead.consent === "denied") return;
  try {
    const email = lead.email.trim().toLowerCase();
    const firstName = (lead.name || "").trim().split(/\s+/)[0]?.toLowerCase() || "";
    const { fbp, fbc } = metaCookies(req);
    const fbclid = String(lead.fbclid || "").replace(/[^\w-]/g, "").slice(0, 500);
    const ip = (req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "");
    const userData: Record<string, unknown> = { em: [sha(email)], country: [sha("ng")] };
    if (firstName) userData.fn = [sha(firstName)];
    if (ip) userData.client_ip_address = ip;
    const ua = req.headers.get("user-agent");
    if (ua) userData.client_user_agent = ua.slice(0, 400);
    if (fbp) userData.fbp = fbp;
    const fbcValue = fbc || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : "");
    if (fbcValue) userData.fbc = fbcValue;

    const body: Record<string, unknown> = {
      data: [{
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: lead.eventId.slice(0, 100),
        action_source: "website",
        event_source_url: (req.headers.get("referer") || "https://shinasalako.com").slice(0, 400),
        user_data: userData,
        custom_data: { content_name: lead.contentName },
      }],
    };
    if (process.env.META_TEST_EVENT_CODE) body.test_event_code = process.env.META_TEST_EVENT_CODE;

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctrl.signal }
    ).finally(() => clearTimeout(timer));
    if (!res.ok) console.error("Meta CAPI lead:", res.status, (await res.text().catch(() => "")).slice(0, 300));
  } catch (err) {
    console.error("Meta CAPI lead failed:", err);
  }
}
