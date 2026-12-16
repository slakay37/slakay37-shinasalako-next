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
export function metaEvent(name: string, params: Params = {}, custom = false) {
  w()?.fbq?.(custom ? "trackCustom" : "track", name, params);
}

/** A form that captures a lead (diagnostic, newsletter, waitlist, enquiry). */
export function trackLead(source: string, metaName: "Lead" | "SubmitApplication" | "Contact" = "Lead") {
  gaEvent("generate_lead", { lead_source: source });
  metaEvent(metaName, { content_name: source });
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
  metaEvent("Purchase", { content_name: productId, currency: "NGN", value: amountNaira ?? 0 });
}
