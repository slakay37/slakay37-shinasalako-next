import type { MetadataRoute } from "next";
import { freeResources } from "@/lib/data/free-resources";

const BASE = "https://shinasalako.com";

// Public pages only. Left out on purpose: thank-you/confirmation pages, the
// diagnostic quiz itself (/entrepreneur-os/diagnostic/take) and pages that
// currently redirect (workshop, voices). Add new public pages here.
const pages: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/entrepreneur-os", priority: 0.9, freq: "weekly" },
  { path: "/entrepreneur-os/beyond-you", priority: 0.9, freq: "weekly" },
  { path: "/entrepreneur-os/diagnostic", priority: 0.9, freq: "monthly" },
  { path: "/entrepreneur-os/ready", priority: 0.8, freq: "monthly" },
  { path: "/entrepreneur-os/book", priority: 0.8, freq: "monthly" },
  { path: "/entrepreneur-os/reset", priority: 0.8, freq: "weekly" },
  { path: "/entrepreneur-os/clarity", priority: 0.8, freq: "monthly" },
  { path: "/entrepreneur-os/coaching", priority: 0.8, freq: "monthly" },
  { path: "/entrepreneur-os/about", priority: 0.6, freq: "monthly" },
  { path: "/newsletter", priority: 0.7, freq: "monthly" },
  { path: "/resources", priority: 0.7, freq: "monthly" },
  { path: "/joseph-protocol", priority: 0.6, freq: "monthly" },
  { path: "/fleet", priority: 0.8, freq: "weekly" },
  { path: "/fleet/book", priority: 0.8, freq: "monthly" },
  { path: "/fleet/about", priority: 0.5, freq: "monthly" },
  { path: "/fleet/assessment", priority: 0.7, freq: "monthly" },
  { path: "/fleet/audit", priority: 0.6, freq: "monthly" },
  { path: "/fleet/diagnostic", priority: 0.6, freq: "monthly" },
  { path: "/fleet/firstlook", priority: 0.6, freq: "monthly" },
  { path: "/fleet/toolkit", priority: 0.6, freq: "monthly" },
  { path: "/fleet/training", priority: 0.7, freq: "monthly" },
  { path: "/fleet/training/cargo-owner", priority: 0.5, freq: "monthly" },
  { path: "/fleet/training/in-house", priority: 0.5, freq: "monthly" },
  { path: "/fleet/training/scoping-call", priority: 0.5, freq: "monthly" },
  { path: "/fleet/training/transporter", priority: 0.5, freq: "monthly" },
  { path: "/fleet/session", priority: 0.5, freq: "monthly" },
  { path: "/fleet/sessions", priority: 0.5, freq: "monthly" },
  { path: "/fleet/session-replay", priority: 0.4, freq: "monthly" },
  { path: "/fleet/blog", priority: 0.6, freq: "weekly" },
  { path: "/fleet/blog/five-mistakes", priority: 0.5, freq: "yearly" },
  { path: "/fleet/blog/maturity-model", priority: 0.5, freq: "yearly" },
  { path: "/fleet/blog/roi-calculation", priority: 0.5, freq: "yearly" },
  { path: "/fleet/press", priority: 0.4, freq: "monthly" },
  { path: "/fleet/contact", priority: 0.5, freq: "yearly" },
  { path: "/entrepreneur-os/privacy", priority: 0.2, freq: "yearly" },
  { path: "/entrepreneur-os/terms", priority: 0.2, freq: "yearly" },
  { path: "/entrepreneur-os/refund-policy", priority: 0.2, freq: "yearly" },
  { path: "/fleet/privacy", priority: 0.2, freq: "yearly" },
  { path: "/fleet/terms", priority: 0.2, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...pages.map((p) => ({
      url: `${BASE}${p.path === "/" ? "" : p.path}`,
      lastModified: now,
      changeFrequency: p.freq,
      priority: p.priority,
    })),
    ...freeResources.map((r) => ({
      url: `${BASE}/free/${r.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
