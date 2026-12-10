/**
 * Checks ONLY the 1800 prefix format (used for route eligibility / redirects).
 * Does NOT imply that the bank record is officially verified or that any
 * specific support scope (card blocking, UPI, KYC, loans) is confirmed.
 */
export function isTrueTollFreeNumber(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 8 && digits.startsWith('1800');
}

/**
 * True only when the number both carries an 1800 prefix AND the bank record
 * itself is explicitly marked verified (`bank.verified === true`).
 */
export function isVerifiedTollFreeNumber(value: string, verified?: boolean): boolean {
  return Boolean(verified) && isTrueTollFreeNumber(value);
}
