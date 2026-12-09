/**
 * Validate Indian mobile numbers.
 *
 * TODO: Not implemented yet. See GitHub issue #4 and CONTRIBUTING.md.
 *
 * @example
 *   isValidIndianMobile("9876543210") // true
 *   isValidIndianMobile("+91 98765-43210") // true
 *   isValidIndianMobile("5876543210") // false
 *   isValidIndianMobile("98765") // false
 */
export function isValidIndianMobile(value: string): boolean {
  const cleaned = value.replace(/[\s-]/g, "");
  let number = cleaned;

  if (number.startsWith("+91")){
    number = number.slice(3);
  } 
  else if(number.startsWith("91") && number.length === 12){
    number = number.slice(2);
  }
  else if (number.startsWith("0") && number.length === 11){
    number = number.slice(1);
  }

  // Step 3: Validate the 10-digit mobile number
  return /^[6-9]\d{9}$/.test(number);
}
