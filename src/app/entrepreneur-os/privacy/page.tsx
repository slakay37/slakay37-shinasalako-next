import { buildMetadata } from "@/lib/metadata";
import { CookieChoiceButton } from "@/components/global/Analytics";
export const metadata = buildMetadata({
  title: "Privacy Policy", description: "Privacy policy for the Entrepreneur OS.",
  path: "/entrepreneur-os/privacy",
});
export default function EosPrivacyPage() {
  return (
    <main>
      <section className="py-16 md:py-24" style={{ background: "#fff" }}>
        <div style={{ maxWidth: "780px" }} className="mx-auto px-5 md:px-8">
          <h1 className="font-serif text-3xl sm:text-4xl mb-4" style={{ color: "var(--navy)" }}>Privacy Policy</h1>
          <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>Last updated: December 2026</p>
          <div className="space-y-5 text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            <p>Shina Salako and SALCOMMS KWIK XTRA LIMITED operate shinasalako.com. We collect only the information you provide name, email, and form responses.</p>
            <p>We use your information to deliver requested content, respond to enquiries, and send communications you opt into. We do not sell your data.</p>
            <p>We use Resend for email delivery and Paystack for payments. Both have their own privacy policies.</p>
            <p>
              <strong>Cookies and analytics.</strong> With your permission, we use Google Analytics to see which pages are
              visited and where visitors come from, and the Meta Pixel to measure which Facebook and Instagram posts lead
              people here and to show our updates to people who have visited. These set cookies only after you click
              Accept on the cookie notice. If you decline, Google Analytics receives only basic visit counts with no
              cookies, and the Meta Pixel does not load. <CookieChoiceButton />.
            </p>
            <p>
              <strong>Payments and ad measurement.</strong> When you pay for something on this site, or ask for your Founder
              Diagnostic by email, our server tells Meta that it happened, with any amount and your email address and phone
              number scrambled (hashed) so they can&rsquo;t be read. This lets us see which Facebook and Instagram ads lead
              to sign-ups and sales. If you clicked Decline on
              the cookie notice, we don&rsquo;t send this.
            </p>
            <p>To unsubscribe or request data deletion, email hello@shinasalako.com.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
