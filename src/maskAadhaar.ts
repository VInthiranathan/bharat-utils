/**
 * Mask Aadhaar numbers for display.
 *
 * @example
 *   maskAadhaar("234567890124") // "XXXX XXXX 0124"
 *   maskAadhaar("2345 6789 0124") // "XXXX XXXX 0124"
 */
export function maskAadhaar(value: string): string {
    if (typeof value !== "string") throw new Error("Aadhaar must be a string");
    const digits = value.replace(/\s/g, "");
    if (!/^\d{12}$/.test(digits)) throw new Error("Aadhaar must be 12 digits");
    return `XXXX XXXX ${digits.slice(-4)}`;
}
