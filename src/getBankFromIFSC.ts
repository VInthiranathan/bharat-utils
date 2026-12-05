const BANKS: Record<string, string> = {
  SBIN: "State Bank of India",
  HDFC: "HDFC Bank",
  ICIC: "ICICI Bank",
  UTIB: "Axis Bank",
  KKBK: "Kotak Mahindra Bank",
  PUNB: "Punjab National Bank",
  BARB: "Bank of Baroda",
  CNRB: "Canara Bank",
  UBIN: "Union Bank of India",
  BKID: "Bank of India",
  IOBA: "Indian Overseas Bank",
  IDIB: "Indian Bank",
  MAHB: "Bank of Maharashtra",
  CBIN: "Central Bank of India",
  UCBA: "UCO Bank",
  PSIB: "Punjab & Sind Bank",
  YESB: "Yes Bank",
  INDB: "IndusInd Bank",
  IDFB: "IDFC First Bank",
  FDRL: "Federal Bank",
};
/**
 * Get bank name from IFSC prefix.
 *
 * TODO: Not implemented yet. See GitHub issue #24 and CONTRIBUTING.md.
 *
 * @example
 *   getBankFromIFSC("SBIN0001234") // "State Bank of India"
 *   getBankFromIFSC("HDFC0000001") // "HDFC Bank"
 *   getBankFromIFSC("ICIC0000001") // "ICICI Bank"
 *   getBankFromIFSC("ZZZZ0000001") // null
 */
export function getBankFromIFSC(ifsc: string): string | null {
  if (typeof ifsc !== "string") return null;
  return BANKS[ifsc.trim().toUpperCase().slice(0, 4)] ?? null;
}
