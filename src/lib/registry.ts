/**
 * Server-side product registry.
 * Prices are NEVER trusted from the client.
 * The server always looks up the price from this registry.
 */

export interface Product {
  id: string;
  name: string;
  amountNaira: number; // in naira
  digital: boolean;
}

export const PRODUCTS: Record<string, Product> = {
  // Fleet book
  "fleet-book-paperback": {
    id: "fleet-book-paperback",
    name: "Fleet Book Paperback",
    amountNaira: 25000,
    digital: false,
  },
  "fleet-book-ebook": {
    id: "fleet-book-ebook",
    name: "Fleet Book eBook",
    amountNaira: 12500,
    digital: true,
  },
  // Paperback (delivered anywhere in Nigeria) plus the eBook straight away
  "fleet-book-bundle": {
    id: "fleet-book-bundle",
    name: "Fleet Book Bundle",
    amountNaira: 30000,
    digital: true,
  },

  // EOS book
  "eos-book-paperback": {
    id: "eos-book-paperback",
    name: "EOS Book Paperback",
    amountNaira: 25000,
    digital: false,
  },
  // Leadership in Practice, Founder Edition (100 tools) — eBook only
  "lip-founder-ebook": {
    id: "lip-founder-ebook",
    name: "Leadership in Practice eBook",
    amountNaira: 10000,
    digital: true,
  },
  "eos-book-ebook": {
    id: "eos-book-ebook",
    name: "EOS Book eBook",
    amountNaira: 12500,
    digital: true,
  },
  // Paperback (delivered anywhere in Nigeria) plus the eBook straight away
  "eos-book-bundle": {
    id: "eos-book-bundle",
    name: "EOS Book Bundle",
    amountNaira: 30000,
    digital: true,
  },

  // Joseph Protocol
  "joseph-book": {
    id: "joseph-book",
    name: "The Joseph Protocol",
    amountNaira: 15000,
    digital: true,
  },
  "joseph-bundle": {
    id: "joseph-bundle",
    name: "The Complete Bundle",
    amountNaira: 25000,
    digital: true,
  },
  "joseph-ebook": {
    id: "joseph-ebook",
    name: "eBook",
    amountNaira: 10000,
    digital: true,
  },

  // Toolkit
  "toolkit-only": {
    id: "toolkit-only",
    name: "The Toolkit.",
    amountNaira: 95000,
    digital: true,
  },
  "toolkit-bundle": {
    id: "toolkit-bundle",
    name: "The Book and the Toolkit.",
    amountNaira: 110000,
    digital: true,
  },

  // CLARITY call (45 minutes, credited towards Beyond You within 14 days)
  "eos-clarity": {
    id: "eos-clarity",
    name: "CLARITY Call",
    amountNaira: 25000,
    digital: false,
  },

  // Beyond You, March 2027 cohort (live online, 11 to 13 March 2027).
  // ₦25,000 less when the buyer paid for a CLARITY call recently (see lib/beyond-you-credit.ts).
  "beyond-you-2027-03": {
    id: "beyond-you-2027-03",
    name: "Beyond You (March 2027)",
    amountNaira: 150000,
    digital: false,
  },
  // A manager or business partner joining a founder who has already paid (up to two per founder)
  "beyond-you-team-2027-03": {
    id: "beyond-you-team-2027-03",
    name: "Beyond You team place (March 2027)",
    amountNaira: 100000,
    digital: false,
  },

  // 14-Day Founder Systems Challenge (25 January to 7 February 2027).
  "founder-challenge-2027-01": {
    id: "founder-challenge-2027-01",
    name: "14-Day Founder Systems Challenge",
    amountNaira: 5000,
    digital: false,
  },

  // Reset 3.0 ticket (30 January 2027)
  "reset-3-ticket": {
    id: "reset-3-ticket",
    name: "Reset 3.0 Ticket",
    amountNaira: 50000,
    digital: false,
  },

  // Workshop (page hidden for now, kept for later use)
  "eos-workshop-full": {
    id: "eos-workshop-full",
    name: "EOS Workshop — Full Payment",
    amountNaira: 185000,
    digital: false,
  },
  "eos-workshop-instalment": {
    id: "eos-workshop-instalment",
    name: "EOS Workshop — First Instalment",
    amountNaira: 97500,
    digital: false,
  },
};

export function getProduct(productId: string): Product | null {
  return PRODUCTS[productId] || null;
}
