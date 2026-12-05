/**
 * Pretty-print Indian mobile numbers.
 *
 * @example
 *   formatIndianMobile("9876543210") // "+91 98765 43210"
 *   formatIndianMobile("+91-98765-43210") // "+91 98765 43210"
 *   formatIndianMobile("12345") // null
 */
export function formatIndianMobile(value: string): string | null {
  if (typeof value !== "string") return null;
  let digits = value.replace(/[\s-]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(digits)) return null;
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}
