import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/global/Analytics";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";

config.autoAddCss = false;

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

// Body text (brand profile: Outfit headlines, Inter body).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Shina Salako | Build a business that works beyond you",
    template: "%s | Shina Salako", // buildMetadata() passes titles WITHOUT "Shina Salako" already in them,
                                    // so this template safely appends it exactly once. Pages that build their
                                    // own full title (rare) should use { title: { absolute: "..." } } instead.
  },
  description:
    "Shina Salako helps founders who are still the bottleneck find the one system holding their business back, and fix it. Author of The Entrepreneur Operating System and a John Maxwell Leadership Team certified coach.",
  metadataBase: new URL("https://shinasalako.com"),
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://shinasalako.com",
    siteName: "Shina Salako",
    title: "Shina Salako | Build a business that works beyond you",
    description:
      "Shina Salako helps founders who are still the bottleneck find the one system holding their business back, and fix it. Author of The Entrepreneur Operating System and a John Maxwell Leadership Team certified coach.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shina Salako | Build a business that works beyond you",
    description:
      "Shina Salako helps founders who are still the bottleneck find the one system holding their business back, and fix it. Author of The Entrepreneur Operating System and a John Maxwell Leadership Team certified coach.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                { "@type": "WebSite", name: "Shina Salako", url: "https://shinasalako.com" },
                {
                  "@type": "Person",
                  name: "Shina Salako",
                  url: "https://shinasalako.com",
                  image: "https://shinasalako.com/images/og-default.jpg",
                  jobTitle: "Founder coach and author",
                },
              ],
            }),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
