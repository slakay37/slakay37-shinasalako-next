import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

/** Escape user-supplied text before putting it into an HTML email. */
export function escapeHtml(value: string): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Save a subscriber to the Resend contact list so they can be emailed later
 * (newsletter, welcome sequence, Reset 3.0 and Beyond You announcements).
 *
 * Uses RESEND_SEGMENT_ID if set, so founder-brand contacts sit in their own segment.
 * Never throws: a failure here must not stop the visitor getting their result.
 */
export async function addToEmailList(email: string, name?: string): Promise<void> {
  try {
    const firstName = (name || "").trim().split(/\s+/)[0] || undefined;
    const segmentId = process.env.RESEND_SEGMENT_ID;
    const { error } = await resend.contacts.create({
      email: email.trim().toLowerCase(),
      firstName,
      unsubscribed: false,
      ...(segmentId ? { segments: [{ id: segmentId }] } : {}),
    });
    // An "already exists" error is fine: the person is already on the list.
    if (error && !/exist/i.test(error.message || "")) {
      console.error("addToEmailList:", error);
    }
  } catch (err) {
    console.error("addToEmailList failed:", err);
  }
}
