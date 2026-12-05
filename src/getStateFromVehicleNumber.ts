const CODES: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CG: "Chhattisgarh",
  CH: "Chandigarh",
  DD: "Dadra and Nagar Haveli and Daman and Diu",
  DN: "Dadra and Nagar Haveli and Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TR: "Tripura",
  TS: "Telangana",
  TG: "Telangana",
  UK: "Uttarakhand",
  UA: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal",
};
/**
 * Get state from a vehicle number.
 *
 * @example
 *   getStateFromVehicleNumber("MH12AB1234") // "Maharashtra"
 *   getStateFromVehicleNumber("ka01mj5678") // "Karnataka"
 *   getStateFromVehicleNumber("22BH1234AB") // null
 */
export function getStateFromVehicleNumber(vehicleNumber: string): string | null {
  if (typeof vehicleNumber !== "string") return null;
  const cleaned = vehicleNumber.replace(/[\s-]/g, "").toUpperCase();
  if (/^\d{2}BH/.test(cleaned)) return null;
  return CODES[cleaned.slice(0, 2)] ?? null;
}
