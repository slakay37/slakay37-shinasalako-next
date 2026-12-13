import { buildMetadata } from "@/lib/metadata";
import GlobalBar from "@/components/global/GlobalBar";
import HubHero from "@/components/hub/HubHero";
import ThreeBooks from "@/components/hub/ThreeBooks";
import ResetStrip from "@/components/hub/ResetStrip";
import InTheRoom from "@/components/hub/InTheRoom";
import WorkWith from "@/components/hub/WorkWith";
import HubNewsletter from "@/components/hub/HubNewsletter";
import HubAuthor from "@/components/hub/HubAuthor";
import HubFinalCta from "@/components/hub/HubFinalCta";
import HubFooter from "@/components/hub/HubFooter";

export const metadata = buildMetadata({
  title: "Shina Salako | Build a business that works beyond you",
  description:
    "Shina Salako helps founders find the one system holding their business back, and fix it. Take the free 12-minute Founder Diagnostic, read The Entrepreneur Operating System, and join Reset 3.0 on 30 January 2027.",
  path: "/",
});

export default function HubPage() {
  return (
    <main>
      <GlobalBar />
      <HubHero />
      <ResetStrip />
      <ThreeBooks />
      <InTheRoom />
      <WorkWith />
      <HubNewsletter />
      <HubAuthor />
      <HubFinalCta />
      <HubFooter />
    </main>
  );
}
