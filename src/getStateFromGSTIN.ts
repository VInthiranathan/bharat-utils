/**
 * GST state codes (the first two digits of a GSTIN) and their state or UT names.
 * Codes 01–38 plus 97 (Other Territory) and 99 (Centre Jurisdiction).
 */
const GST_STATE_CODES: Record<string, string> = {
  "01": "Jammu and Kashmir",
  "02": "Himachal Pradesh",
  "03": "Punjab",
  "04": "Chandigarh",
  "05": "Uttarakhand",
  "06": "Haryana",
  "07": "Delhi",
  "08": "Rajasthan",
  "09": "Uttar Pradesh",
  "10": "Bihar",
  "11": "Sikkim",
  "12": "Arunachal Pradesh",
  "13": "Nagaland",
  "14": "Manipur",
  "15": "Mizoram",
  "16": "Tripura",
  "17": "Meghalaya",
  "18": "Assam",
  "19": "West Bengal",
  "20": "Jharkhand",
  "21": "Odisha",
  "22": "Chhattisgarh",
  "23": "Madhya Pradesh",
  "24": "Gujarat",
  "25": "Daman and Diu",
  "26": "Dadra and Nagar Haveli and Daman and Diu",
  "27": "Maharashtra",
  "28": "Andhra Pradesh (Old)",
  "29": "Karnataka",
  "30": "Goa",
  "31": "Lakshadweep",
  "32": "Kerala",
  "33": "Tamil Nadu",
  "34": "Puducherry",
  "35": "Andaman and Nicobar Islands",
  "36": "Telangana",
  "37": "Andhra Pradesh",
  "38": "Ladakh",
  "97": "Other Territory",
  "99": "Centre Jurisdiction",
};

/**
 * Get the state or UT name from the first two digits of a GSTIN.
 * Returns null for non-strings, malformed input, or unknown state codes.
 *
 * @example
 *   getStateFromGSTIN("27AAPFU0939F1ZV") // "Maharashtra"
 *   getStateFromGSTIN("29AAAAA0000A1Z5") // "Karnataka"
 *   getStateFromGSTIN("07AAAAA0000A1Z5") // "Delhi"
 *   getStateFromGSTIN("00AAAAA0000A1Z5") // null
 */
export function getStateFromGSTIN(gstin: string): string | null {
  if (typeof gstin !== "string") return null;
  const code = gstin.trim().slice(0, 2);
  if (!/^\d{2}$/.test(code)) return null;
  return Object.prototype.hasOwnProperty.call(GST_STATE_CODES, code)
    ? GST_STATE_CODES[code]
    : null;
}
