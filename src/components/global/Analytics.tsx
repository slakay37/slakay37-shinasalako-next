'use client';
import Script from "next/script";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { gaEvent, metaEvent } from "@/lib/track";

// Google Analytics 4 (account "Shina Salako", property shinasalako.com)
const GA_ID = "G-WL336GLS44";
// Meta Pixel ("Shina Salako Website Pixel", SHINA business portfolio)
const PIXEL_ID = "1809077643687073";
const KEY = "ss-cookie-consent"; // "granted" | "denied"

type W = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

function loadPixel() {
  const win = window as W & { _fbq?: unknown };
  if (win.fbq) return;
  /* Meta's standard loader, unchanged in behaviour */
  const n = function (...args: unknown[]) {
    const self = n as unknown as { callMethod?: (...a: unknown[]) => void; queue: unknown[] };
    if (self.callMethod) self.callMethod(...args);
    else self.queue.push(args);
  } as unknown as W["fbq"] & { push: unknown; loaded: boolean; version: string; queue: unknown[] };
  win.fbq = n;
  if (!win._fbq) win._fbq = n;
  (n as unknown as { push: unknown }).push = n;
  (n as unknown as { loaded: boolean }).loaded = true;
  (n as unknown as { version: string }).version = "2.0";
  (n as unknown as { queue: unknown[] }).queue = [];
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  win.fbq?.("init", PIXEL_ID);
  win.fbq?.("track", "PageView");
}

const EVT = "ss-consent-change";
let memo: string | null = null; // fallback when storage is blocked

function readChoice(): string {
  try {
    const v = localStorage.getItem(KEY);
    if (v) return v;
  } catch { /* storage blocked */ }
  return memo ?? "none";
}

function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
}

export default function Analytics() {
  const pathname = usePathname();
  // "ssr" while rendering on the server, then the stored choice ("none" if not chosen yet).
  const stored = useSyncExternalStore(subscribe, readChoice, () => "ssr");
  const consent = stored === "granted" || stored === "denied" ? stored : null;
  const ready = stored !== "ssr";
  const first = useRef(true);

  // Apply the choice: update Google Consent Mode, load the Pixel only on accept.
  useEffect(() => {
    if (consent !== "granted") return;
    (window as W).gtag?.("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
    loadPixel();
  }, [consent]);

  // Pixel page views on in-app navigation (GA4 tracks these itself).
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (consent === "granted") (window as W).fbq?.("track", "PageView");
  }, [pathname, consent]);

  // Keep the Facebook ad click id for this visit, so a payment on a later page can be matched to the ad.
  useEffect(() => {
    try {
      const id = new URLSearchParams(location.search).get("fbclid");
      if (id) sessionStorage.setItem("ss-fbclid", id);
    } catch { /* storage blocked */ }
  }, []);

  // Sales video plays and completions, for any <video> on the site.
  useEffect(() => {
    const onPlay = (e: Event) => {
      const v = e.target as HTMLVideoElement;
      if (!(v instanceof HTMLVideoElement) || v.dataset.tracked) return;
      v.dataset.tracked = "1";
      const title = v.currentSrc.split("/").pop() || "video";
      gaEvent("video_start", { video_title: title, page_path: location.pathname });
      metaEvent("VideoPlay", { content_name: title }, true);
    };
    const onEnded = (e: Event) => {
      const v = e.target as HTMLVideoElement;
      if (!(v instanceof HTMLVideoElement)) return;
      const title = v.currentSrc.split("/").pop() || "video";
      gaEvent("video_complete", { video_title: title, page_path: location.pathname });
      metaEvent("VideoComplete", { content_name: title }, true);
    };
    document.addEventListener("play", onPlay, true);
    document.addEventListener("ended", onEnded, true);
    return () => {
      document.removeEventListener("play", onPlay, true);
      document.removeEventListener("ended", onEnded, true);
    };
  }, []);

  function choose(v: "granted" | "denied") {
    try { localStorage.setItem(KEY, v); } catch { /* ignore */ }
    memo = v;
    window.dispatchEvent(new Event(EVT));
  }

  return (
    <>
      {/* Consent Mode v2: nothing stored until the visitor accepts; GA sends cookieless pings meanwhile. */}
      <Script id="ga-consent" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        var c = null; try { c = localStorage.getItem('${KEY}'); } catch (e) {}
        var g = c === 'granted' ? 'granted' : 'denied';
        gtag('consent', 'default', {
          analytics_storage: g, ad_storage: g, ad_user_data: g, ad_personalization: g,
          wait_for_update: 500
        });
        gtag('js', new Date());
        gtag('config', '${GA_ID}');
      `}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />

      {ready && consent === null && (
        <div
          role="dialog"
          aria-label="Cookie notice"
          className="fixed bottom-0 inset-x-0 z-[60] p-3 sm:p-4"
        >
          <div
            className="mx-auto max-w-3xl rounded-xl shadow-lg px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3"
            style={{ background: "var(--navy-dark)", color: "#fff" }}
          >
            <p className="text-sm leading-snug flex-1">
              We use cookies to see which pages help founders most and to show our updates to people who visited.
              You choose.{" "}
              <Link href="/entrepreneur-os/privacy" className="underline" style={{ color: "#fff" }}>
                Privacy policy
              </Link>
            </p>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => choose("denied")}
                className="px-4 py-2 rounded-full text-sm font-semibold"
                style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,.5)" }}
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => choose("granted")}
                className="px-4 py-2 rounded-full text-sm font-semibold border-0"
                style={{ background: "var(--amber)", color: "#fff" }}
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/** Lets a visitor reopen the cookie notice (used on the privacy page). */
export function CookieChoiceButton() {
  return (
    <button
      type="button"
      onClick={() => {
        try { localStorage.removeItem(KEY); } catch { /* ignore */ }
        memo = null;
        window.dispatchEvent(new Event(EVT));
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      }}
      className="underline font-semibold"
      style={{ color: "var(--navy)", background: "none", border: 0, padding: 0, cursor: "pointer" }}
    >
      Change your cookie choice
    </button>
  );
}
