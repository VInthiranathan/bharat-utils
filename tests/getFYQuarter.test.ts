import { describe, expect, it } from "vitest";
import { getFYQuarter } from "../src";

describe("getFYQuarter", () => {
  it("maps the examples from the issue", () => {
    expect(getFYQuarter(new Date(2026, 3, 15))).toBe("Q1");
    expect(getFYQuarter(new Date(2026, 11, 5))).toBe("Q3");
    expect(getFYQuarter(new Date(2027, 1, 1))).toBe("Q4");
  });

  it("maps every month to its quarter", () => {
    const expected = ["Q4", "Q4", "Q4", "Q1", "Q1", "Q1", "Q2", "Q2", "Q2", "Q3", "Q3", "Q3"];
    expected.forEach((quarter, month) => {
      expect(getFYQuarter(new Date(2026, month, 1))).toBe(quarter);
    });
  });

  it("includes the first and last day of each quarter boundary", () => {
    expect(getFYQuarter(new Date(2026, 2, 31))).toBe("Q4");
    expect(getFYQuarter(new Date(2026, 3, 1))).toBe("Q1");
    expect(getFYQuarter(new Date(2026, 5, 30))).toBe("Q1");
    expect(getFYQuarter(new Date(2026, 6, 1))).toBe("Q2");
  });

  it("rejects invalid inputs", () => {
    expect(() => getFYQuarter("2026-04-15" as unknown as Date)).toThrow(TypeError);
    expect(() => getFYQuarter(new Date("not a date"))).toThrow(RangeError);
  });
});
