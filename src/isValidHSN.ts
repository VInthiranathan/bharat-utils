/**
 * Validate HSN/SAC code format.
 *
 * Accepts exactly 4, 6, or 8 ASCII digits.
 *
 * @example
 *   isValidHSN("8471") // true
 *   isValidHSN("847130") // true
 *   isValidHSN("84713010") // true
 *   isValidHSN("84713") // false
 */
export function isValidHSN(value: string): boolean {
  return /^\d{4}(?:\d{2}){0,2}$/.test(value);
}
