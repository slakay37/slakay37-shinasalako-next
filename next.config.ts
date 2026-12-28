import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-XSS-Protection",
    value: "1; mode=block",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.paystack.co https://checkout.paystack.com https://fonts.googleapis.com https://www.googletagmanager.com https://connect.facebook.net",
      "frame-src https://checkout.paystack.com https://www.facebook.com",
      "img-src 'self' data: https:",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "connect-src 'self' https://api.paystack.co https://api.resend.com https://js.paystack.co https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.facebook.com https://connect.facebook.net",
      "worker-src 'self' blob:",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // The workshop page is hidden until a date is set (see src/lib/data/workshop.ts).
  // To launch, delete this redirect and add the links back to the nav and footer.
  // While hidden, /entrepreneur-os/workshop?preview=1 still shows the page.
  async redirects() {
    return [
      { source: "/entrepreneur-os/workshop", missing: [{ type: "query", key: "preview" }], destination: "/entrepreneur-os/reset", permanent: false },
      // Founder Voices is hidden until there are real founder stories (the page code is kept). To bring it back, delete this redirect and re-add the footer link.
      { source: "/entrepreneur-os/voices", destination: "/entrepreneur-os", permanent: false },
      // Short link for the Beyond You workbook, used in the joining email.
      { source: "/beyond-you/workbook", destination: "/downloads/beyond-you-workbook.pdf", permanent: false },
      // Short link said aloud in the Beyond You sales video.
      { source: "/beyond-you", destination: "/entrepreneur-os/beyond-you", permanent: false },
      // Short link for the 14-Day Founder Systems Challenge (posts and the CHALLENGE keyword reply).
      { source: "/challenge", destination: "/entrepreneur-os/challenge", permanent: false },
      // Short link printed in the Leadership in Practice sampler.
      { source: "/leadership", destination: "/entrepreneur-os/leadership-in-practice", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
