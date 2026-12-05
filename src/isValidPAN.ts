/**
 * Checks whether a string is a validly formatted PAN (Permanent Account Number).
 *
 * A PAN has 5 uppercase letters, 4 digits and 1 uppercase letter.
 * Surrounding spaces are ignored and lowercase input is accepted.
 *
 * @example
 *   isValidPAN("ABCDE1234F") // true
 *   isValidPAN("abcde1234f") // true
 *   isValidPAN("ABCD1234F")  // false
 *   isValidPAN("")           // false
 */
export function isValidPAN(value: string): boolean {
  if (typeof value !== "string") return false;
  return /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(value.trim().toUpperCase());
}
