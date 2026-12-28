import { buildMetadata } from "@/lib/metadata";
import FleetBookClient from "@/components/fleet/FleetBookClient";

export const metadata = buildMetadata({
  title: "Telematics & Fleet Management: run a fleet you can see and control",
  description:
    "Telematics & Fleet Management, the operating playbook for fleet leaders in emerging markets. Buy the paperback or eBook.",
  path: "/fleet/book",
});

export default function FleetBookPage() {
  return <FleetBookClient />;
}
