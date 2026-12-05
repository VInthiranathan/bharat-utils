/**
 * Get the Indian financial-year quarter.
 *
 * The Indian financial year runs April to March:
 * Apr–Jun = Q1, Jul–Sep = Q2, Oct–Dec = Q3, Jan–Mar = Q4.
 *
 * @throws {TypeError} if `date` is not a Date.
 * @throws {RangeError} if `date` is an invalid Date.
 *
 * @example
 *   getFYQuarter(new Date(2026, 3, 15)) // "Q1"
 *   getFYQuarter(new Date(2026, 11, 5)) // "Q3"
 *   getFYQuarter(new Date(2027, 1, 1)) // "Q4"
 */
export function getFYQuarter(date: Date): "Q1" | "Q2" | "Q3" | "Q4" {
  if (!(date instanceof Date)) throw new TypeError("getFYQuarter expects a Date");
  if (Number.isNaN(date.getTime())) throw new RangeError("getFYQuarter received an invalid Date");
  const fyMonth = (date.getMonth() + 9) % 12; // April = 0 ... March = 11
  return (["Q1", "Q2", "Q3", "Q4"] as const)[Math.floor(fyMonth / 3)];
}
