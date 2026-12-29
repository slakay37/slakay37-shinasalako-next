import type { BookCard, DiagnosticLink, ServiceCard, CredentialBadge } from "@/types/shared";

export const hubBooks: BookCard[] = [
  {
    slug: "eos",
    label: "For founders",
    title: "The Entrepreneur Operating System",
    who: "For the founder who has become the bottleneck — building a business that works beyond them.",
    description:
      "Your business runs on five operating systems, and one of them is leaking. This is the playbook for finding the leak and building the 90-day plan to fix it. The book, a twelve-minute founder diagnostic, and Reset 3.0.",
    href: "/entrepreneur-os",
    accentColor: "#ff6b00",
  },
  {
    slug: "fleet",
    label: "For fleet leaders",
    title: "Telematics & Fleet Management",
    who: "For the people who run fleets — and the leaders who answer for them at the top of the house.",
    description:
      "The operating playbook for fleet leaders in emerging markets — built on the seven-layer Fleet Operating System and twelve years embedded at Guinness Nigeria. The book, the training programmes, and a ten-minute maturity diagnostic.",
    href: "/fleet",
    accentColor: "#ff6b00",
  },
  {
    slug: "joseph",
    label: "For the season you are in",
    title: "The Joseph Protocol",
    who: "For the builder in a long season — naming the phase you are in and what it asks of you.",
    description:
      "A framework for the phases every builder moves through. The workbook, plus a Find Your Phase quiz that tells you which phase you are in and the next step it calls for — printable as a one-page result.",
    href: "/joseph-protocol",
    accentColor: "#1a3c6e",
  },
];

export const hubDiagnostics: DiagnosticLink[] = [
  {
    title: "The Founder Diagnostic",
    description:
      "Fifteen questions, five operating systems, one clear answer about where your business is silently leaking.",
    href: "/entrepreneur-os/diagnostic",
  },
  {
    title: "The Launch Readiness Test",
    description:
      "Not launched yet? Twenty-five questions across the five systems: your readiness score, your red, amber and green items, and what to fix before you spend serious money.",
    href: "/entrepreneur-os/ready",
  },
  {
    title: "The Fleet Maturity Assessment",
    description:
      "Eighteen questions across the seven FOS layers — your maturity stage and the layer holding the others back, in ten minutes.",
    href: "/fleet/assessment",
  },
  {
    title: "Find Your Phase",
    description:
      "A short quiz that names the phase you are building through and the single next step it calls for — printable to keep.",
    href: "/joseph-protocol#quiz",
  },
];

export const hubServices: ServiceCard[] = [
  {
    label: "Coaching",
    title: "1:1 founder coaching",
    description:
      "Six sessions over three months. We start with the system that is holding your business back and fix it together, with accountability between sessions.",
    ctaText: "Apply for coaching →",
    ctaHref: "/entrepreneur-os/coaching",
  },
  {
    label: "Workshops",
    title: "Leadership team workshops",
    description:
      "Half-day or full-day sessions where your leadership team applies the five operating systems to your business: clear priorities, clear KPIs and accountability that reaches every desk.",
    ctaText: "Book a workshop →",
    ctaHref: "/entrepreneur-os/coaching",
  },
  {
    label: "Speaking",
    title: "Keynotes & conferences",
    description:
      "Keynotes for conferences, business communities and leadership retreats on building a business that works beyond the founder.",
    ctaText: "Enquire about speaking →",
    ctaHref: "/entrepreneur-os/coaching",
  },
];

export const hubCredentials: CredentialBadge[] = [
  { value: "18+ years", label: "Building & selling businesses" },
  { value: "Maxwell Leadership", label: "Certified coach & speaker" },
  { value: "Author", label: "The Entrepreneur Operating System" },
  { value: "RESET", label: "Conference founder & host" },
];
