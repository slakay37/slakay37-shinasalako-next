import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/worksheet-thanks", "/fleet/training/confirmation"] },
    sitemap: "https://shinasalako.com/sitemap.xml",
    host: "https://shinasalako.com",
  };
}
