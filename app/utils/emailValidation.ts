/**
 * Email validation for waitlist signup.
 * Shared by HeaderHero and LetsConnect so validation rules live in one place.
 *
 * EMAIL_REGEX: standard format local@domain.tld, no spaces in local/domain.
 * validateEmail: returns false for non-strings or invalid format; trims input before testing.
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value: string): boolean {
  if (typeof value !== "string") return false;
  return EMAIL_REGEX.test(value.trim());
}
