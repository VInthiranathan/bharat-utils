/**
 * Format numbers as Indian Rupees.
 *
 * @example
 *   formatINR(1234567) // "₹12,34,567.00"
 *   formatINR(1234567.5) // "₹12,34,567.50"
 *   formatINR(0) // "₹0.00"
 *   formatINR(-1000) // "-₹1,000.00"
 */
export function formatINR(amount: number): string {
  const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
  return formatter.format(amount);
}
