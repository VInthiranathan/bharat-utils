import { describe, expect, it } from "vitest";
import { isValidPAN } from "../src";

describe("isValidPAN", () => {
  it("accepts valid PAN numbers", () => {
    expect(isValidPAN("ABCDE1234F")).toBe(true);
    expect(isValidPAN("ZZZPX9876Q")).toBe(true);
  });

  it("accepts lowercase input and surrounding spaces", () => {
    expect(isValidPAN("abcde1234f")).toBe(true);
    expect(isValidPAN(" ABCDE1234F ")).toBe(true);
  });

  it("rejects the wrong letter/digit layout", () => {
    expect(isValidPAN("ABCD1234F")).toBe(false);
    expect(isValidPAN("ABCDE12345")).toBe(false);
    expect(isValidPAN("1BCDE1234F")).toBe(false);
    expect(isValidPAN("ABCDE1234FF")).toBe(false);
  });

  it("rejects empty and non-string input", () => {
    expect(isValidPAN("")).toBe(false);
    expect(isValidPAN("   ")).toBe(false);
    expect(isValidPAN(undefined as unknown as string)).toBe(false);
  });
});
