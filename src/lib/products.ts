/**
 * Maps a Paystack metadata product key to the R2 file key for that product.
 * File keys must match exactly what is in the R2 bucket (case-sensitive).
 */
export const PRODUCT_FILE_MAP: Record<string, string> = {
  // Fleet book
  "Fleet Book Paperback": "", // physical — no PDF delivery
  "Fleet Book eBook": "site:/dl/fleet/0ffa84e7240709c2/Telematics-and-Fleet-Management.pdf",
  "Fleet Book Bundle": "site:/dl/fleet/0ffa84e7240709c2/Telematics-and-Fleet-Management.pdf", // + paperback shipped

  // EOS book
  "EOS Book Paperback": "", // physical — no PDF delivery
  // "site:" = stored on shinasalako.com itself (public/dl, guarded by src/proxy.ts), not in R2
  "EOS Book eBook": "site:/dl/eos/89928256978a1df3/The-Entrepreneur-Operating-System.pdf",
  "EOS Book Bundle": "site:/dl/eos/89928256978a1df3/The-Entrepreneur-Operating-System.pdf", // + paperback shipped

  // Leadership in Practice, Founder Edition
  "Leadership in Practice eBook": "site:/dl/lip/4bd19f4c104d5d38/Leadership-in-Practice-Founder-Edition.pdf",

  // Joseph Protocol
  "The Joseph Protocol": "joseph/joseph-protocol-book/THE JOSEPH PROTOCOL.pdf",
  "The Complete Bundle": "joseph/joseph-protocol-book/THE JOSEPH PROTOCOL.pdf",
  "eBook": "joseph/joseph-protocol-book/THE JOSEPH PROTOCOL.pdf",

  // Toolkit
  "The Toolkit.": "site:/dl/toolkit/d0d3911740fb4ffb/SALCOMMS_Practitioners_Toolkit.zip",
  "The Book and the Toolkit.": "site:/dl/toolkit/d0d3911740fb4ffb/SALCOMMS_Practitioners_Toolkit.zip",
};

/**
 * Returns true if this product requires digital delivery (has a file key).
 */
export function requiresDigitalDelivery(product: string): boolean {
  return !!PRODUCT_FILE_MAP[product];
}

/**
 * Products that include a printed book to dispatch (some also carry a download).
 */
const PHYSICAL_PRODUCTS = new Set([
  "Fleet Book Paperback",
  "EOS Book Paperback",
  "EOS Book Bundle",
  "Fleet Book Bundle",
  "The Book and the Toolkit.",
]);

export function includesPhysical(product: string): boolean {
  return PHYSICAL_PRODUCTS.has(product);
}
