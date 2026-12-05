/**
 * Format dates as DD/MM/YYYY.
 *
 * @example
 *   formatIndianDate(new Date(2026, 11, 5)) // "05/12/2026"
 *   formatIndianDate(new Date(2027, 0, 26)) // "26/01/2027"
 */
export function formatIndianDate(date: Date): string {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
     throw new Error("date must be a valid Date");
    }
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}
