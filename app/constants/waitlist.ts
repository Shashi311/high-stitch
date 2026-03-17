/**
 * Waitlist / launch signup API.
 * WAITLIST_EMAIL_API_BASE: base URL for the waitlist service (no trailing slash).
 * WAITLIST_EMAIL_API_PATH: path for the send endpoint (e.g. /email/send).
 * Used by useWaitlistSubmit to build the full URL with ?to=encodedEmail.
 */
export const WAITLIST_EMAIL_API_BASE =
  "https://api-dev-highstitch.creware.tech";

export const WAITLIST_EMAIL_API_PATH = "/email/send";
