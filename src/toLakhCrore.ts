/**
 * Convert numbers to lakh/crore words.
 *
 * Amounts of 1 crore (1,00,00,000) and above are shown in crore, amounts of
 * 1 lakh (1,00,000) and above in lakh, both rounded to at most 2 decimals with
 * trailing zeros removed. Smaller amounts are returned with Indian grouping.
 * Non-finite or non-numeric input returns an empty string.
 *
 * @example
 *   toLakhCrore(15000000) // "1.5 crore"
 *   toLakhCrore(10000000) // "1 crore"
 *   toLakhCrore(250000) // "2.5 lakh"
 *   toLakhCrore(99999) // "99,999"
 */
export function toLakhCrore(amount: number): string {
  if (typeof amount !== "number" || !Number.isFinite(amount)) return "";

  const sign = amount < 0 ? "-" : "";
  const abs = Math.round(Math.abs(amount) * 100) / 100;

  const lakh = round2(abs / 100000);
  if (abs >= 10000000 || lakh >= 100) {
    return `${sign}${round2(abs / 10000000)} crore`;
  }
  if (abs >= 100000) {
    return `${sign}${lakh} lakh`;
  }
  return sign + groupIndian(String(abs));
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/** Insert Indian-style commas into a plain integer string (e.g. "1234567" -> "12,34,567"). */
function groupIndian(plain: string): string {
  const [intPart, fraction] = plain.split(".");
  let grouped = intPart;
  if (intPart.length > 3) {
    const last3 = intPart.slice(-3);
    const rest = intPart.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    grouped = `${rest},${last3}`;
  }
  return fraction !== undefined ? `${grouped}.${fraction}` : grouped;
}
