/**
 * Reset 3.0 venue. While RESET_VENUE is null the site and emails say the venue
 * will be announced. When it's confirmed, set it here (one line) and every page
 * and confirmation email picks it up.
 */
type Venue = { name: string; address: string };
export const RESET_VENUE = null as Venue | null;
// e.g. { name: "Venue name", address: "Street, Area, Lagos" }

export const resetVenueText = () =>
  RESET_VENUE ? `${RESET_VENUE.name}, ${RESET_VENUE.address}` : null;
