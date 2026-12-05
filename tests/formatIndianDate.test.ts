import { describe, expect, it } from "vitest";
import { formatIndianDate } from "../src";

describe("formatIndianDate", () => {
  it("formats as DD/MM/YYYY with leading zeros", () => {
    expect(formatIndianDate(new Date(2026, 11, 5))).toBe("05/12/2026");
    expect(formatIndianDate(new Date(2027, 0, 26))).toBe("26/01/2027");
  });

  it("throws on an invalid date", () => {
    expect(() => formatIndianDate(new Date("not a date"))).toThrow();
  });
});