/**
 * Validate Voter ID (EPIC) format.
 * @example
 *   isValidVoterID("ABC1234567") // true
 *   isValidVoterID("AB12345678") // false
 */
export function isValidVoterID(value: string): boolean {
    if (typeof value !== "string") return false;
    return /^[A-Z]{3}\d{7}$/.test(value.trim().toUpperCase());
}
