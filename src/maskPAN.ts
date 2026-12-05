/**
 * Mask PAN numbers for display.
 *
 * @example
 *   maskPAN("ABCDE1234F") // "XXXXXX234F"
 *   maskPAN("abcde1234f") // "XXXXXX234F"
 */
export function maskPAN(value: string): string {
    if (typeof value !== "string") throw new Error("PAN must be a string");
    const pan = value.trim().toUpperCase();
    if (pan.length !== 10) throw new Error("PAN must be 10 characters");
    return "X".repeat(6) + pan.slice(-4);
}
