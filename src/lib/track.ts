// One place to record key actions in Google Analytics 4 and the Meta Pixel.
// Safe to call anywhere on the client: it does nothing on the server, and the
// Meta Pixel only receives events after the visitor accepts cookies (see Analytics.tsx).

type Params = Record<string, string | number | boolean | undefined>;

type W = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

function w(): W | null {
  return typeof window === "undefined" ? null : (window as W);
}

/** Send a GA4 event (works cookieless until consent, via Consent Mode). */
export function gaEvent(name: string, params: Params = {}) {
  w()?.gtag?.("event", name, params);
}

/** Send a Meta Pixel standard event, or a custom one when custom is true. */
export function metaEvent(name: string, params: Params = {}, custom = false, eventId?: string) {
  if (eventId) w()?.fbq?.(custom ? "trackCustom" : "track", name, params, { eventID: eventId });
  else w()?.fbq?.(custom ? "trackCustom" : "track", name, params);
}

/**
 * Sent with every checkout so the server can report the sale to Meta (lib/meta-capi.ts):
 * the visitor's cookie choice, and the Facebook click id if they arrived from an ad.
 */
export function adMeta(): { trackConsent: string; trackFbclid?: string } {
  if (typeof window === "undefined") return { trackConsent: "none" };
  let consent = "none";
  let fbclid: string | undefined;
  try { consent = localStorage.getItem("ss-cookie-consent") || "none"; } catch { /* storage blocked */ }
  try {
    fbclid = new URLSearchParams(location.search).get("fbclid") || sessionStorage.getItem("ss-fbclid") || undefined;
  } catch { /* storage blocked */ }
  return consent === "denied" ? { trackConsent: "denied" } : { trackConsent: consent, ...(fbclid ? { trackFbclid: fbclid } : {}) };
}

/** A form that captures a lead (diagnostic, newsletter, waitlist, enquiry). */
export function trackLead(source: string, metaName: "Lead" | "SubmitApplication" | "Contact" = "Lead", eventId?: string) {
  gaEvent("generate_lead", { lead_source: source });
  metaEvent(metaName, { content_name: source }, false, eventId);
}

/**
 * A step on the way to paying, so reports show where visitors stop:
 * join_section_view → join_click → form_start → begin_checkout (Paystack opens) → purchase,
 * or checkout_cancelled / checkout_error. Sent to GA4 and, as a custom event, to the Meta Pixel.
 */
export function trackStep(
  step: "join_section_view" | "join_click" | "form_start" | "checkout_cancelled" | "checkout_error",
  productId: string,
  params: Params = {}
) {
  gaEvent(step, { item_id: productId, ...params });
  const meta: Record<string, string> = {
    join_section_view: "ViewJoinSection",
    join_click: "JoinClick",
    form_start: "StartJoinForm",
    checkout_cancelled: "CheckoutCancelled",
    checkout_error: "CheckoutError",
  };
  metaEvent(meta[step], { content_name: productId, ...params }, true);
}

/** Payment popup opened for a product. */
export function trackCheckout(productId: string, amountNaira?: number) {
  gaEvent("begin_checkout", {
    currency: "NGN",
    value: amountNaira,
    item_id: productId,
  });
  metaEvent("InitiateCheckout", { content_name: productId, currency: "NGN", value: amountNaira });
}

/** Payment completed in the Paystack popup. */
export function trackPurchase(productId: string, reference: string, amountNaira?: number) {
  gaEvent("purchase", {
    transaction_id: reference,
    currency: "NGN",
    value: amountNaira,
    item_id: productId,
  });
  // Same event id as the server-side Purchase (the Paystack reference), so Meta counts it once.
  metaEvent("Purchase", { content_name: productId, currency: "NGN", value: amountNaira ?? 0 }, false, reference);
}

/** A unique id for one event, shared by the browser Pixel and the server so Meta counts it once. */
export function newEventId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
