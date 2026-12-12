/**
 * Free founder resources (lead magnets) behind the Meta keywords.
 * Each one gets a page at /free/<slug> and is emailed by /api/free/<slug>.
 * To add one: drop the PDF in public/downloads, a page-1 image in
 * public/images/free, and add an entry here.
 */
export type FreeResource = {
  slug: string;
  keyword: string;
  name: string;
  system: string;
  headline: string;
  subheadline: string;
  button: string;
  pdf: string;
  image: string;
  pages: number;
  inside: string[];
  why: string;
};

export const freeResources: FreeResource[] = [
  {
    slug: "sop",
    keyword: "SOP",
    name: "The Four Questions Task Audit",
    system: "Management OS",
    headline: "Get it off your desk",
    subheadline: "The four questions for every task, plus a template for your first SOP.",
    button: "Send me the audit",
    pdf: "/downloads/four-questions-task-audit.pdf",
    image: "/images/free/sop.jpg",
    pages: 3,
    inside: [
      "A one-week log of everything you do, however small",
      "The four questions to ask of every task: improve, outsource, delegate or delete",
      "A shortlist of the three tasks to take off your desk first",
      "A fill-in template for your first standard operating procedure",
      "Four steps to hand the task over so it stays handed over",
    ],
    why: "Anything you do more than once should be a system. I used to approve every leave request, do the accounts and drive the engineers to installations. Writing it all down was the first step to handing it over.",
  },
  {
    slug: "cash",
    keyword: "CASH",
    name: "The Cash and Margin Check",
    system: "Model OS",
    headline: "Cash flow is the oxygen of your business",
    subheadline: "A one-sheet monthly check for your cash and your margins, in naira.",
    button: "Send me the check",
    pdf: "/downloads/cash-and-margin-check.pdf",
    image: "/images/free/cash.jpg",
    pages: 2,
    inside: [
      "A monthly cash check to fill in on the last Friday of every month",
      "Three warning signs that your cash is in trouble",
      "A margin table for every product or service you sell",
      "Three questions to ask before you take a big job",
    ],
    why: "On our first big contract, we had to fund the work before we could invoice it. In my first business, the margin kept getting thinner until volume couldn't save it. This check catches both problems early.",
  },
];

export function getFreeResource(slug: string): FreeResource | undefined {
  return freeResources.find((r) => r.slug === slug);
}
