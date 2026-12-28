import { buildMetadata } from "@/lib/metadata";
import FleetToolkitClient from "@/components/fleet/FleetToolkitClient";

export const metadata = buildMetadata({
  title: "The Practitioner's Toolkit: 18 templates from the playbook",
  description:
    "18 editable templates and the extended case study, built from the book: KPI dictionary, transporter scorecard, control-tower routine, ROI calculator, sample SOPs, the maturity workbook, the six-month practice plan, the extended Guinness case study, and more. Editable templates for cargo-owner and transporter operations.",
  path: "/fleet/toolkit",
});

export default function ToolkitPage() {
  return <FleetToolkitClient />;
}
