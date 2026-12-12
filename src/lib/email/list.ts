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
 * extraSegmentId adds the contact to a second segment too (e.g. Reset 3.0 interest).
 * Never throws: a failure here must not stop the visitor getting their result.
 */
export type ListResult = "new" | "existing" | "unknown";

export async function addToEmailList(email: string, name?: string, extraSegmentId?: string): Promise<ListResult> {
  try {
    const firstName = (name || "").trim().split(/\s+/)[0] || undefined;
    const segmentIds = [process.env.RESEND_SEGMENT_ID, extraSegmentId].filter(Boolean) as string[];
    // Look the contact up first: create() does not reliably report duplicates.
    const lookup = await resend.contacts.get({ email: email.trim().toLowerCase() }).catch(() => null);
    const alreadyThere = Boolean(lookup?.data);
    // Never re-create an existing contact: that could re-subscribe someone who opted out.
    const { error } = alreadyThere
      ? { error: null }
      : await resend.contacts.create({
      email: email.trim().toLowerCase(),
      firstName,
      unsubscribed: false,
          ...(segmentIds.length ? { segments: segmentIds.map((id) => ({ id })) } : {}),
        });
    // An "already exists" error is fine: the person is already on the list.
    if (alreadyThere || (error && /exist/i.test(error.message || ""))) {
      // Already a contact: still make sure they are in every segment asked for.
      await Promise.allSettled(
        segmentIds.map((segmentId) =>
          resend.contacts.segments.add({ email: email.trim().toLowerCase(), segmentId })
        )
      );
      return "existing";
    } else if (error) {
      console.error("addToEmailList:", error);
      return "unknown";
    }
    return "new";
  } catch (err) {
    console.error("addToEmailList failed:", err);
    return "unknown";
  }
}
