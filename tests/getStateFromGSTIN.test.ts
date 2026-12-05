import { describe, expect, it } from "vitest";
import { getStateFromGSTIN } from "../src";

describe("getStateFromGSTIN", () => {
  it("returns the state name for known GST state codes", () => {
    expect(getStateFromGSTIN("27AAPFU0939F1ZV")).toBe("Maharashtra");
    expect(getStateFromGSTIN("29AAAAA0000A1Z5")).toBe("Karnataka");
    expect(getStateFromGSTIN("07AAAAA0000A1Z5")).toBe("Delhi");
  });

  it("returns the UT names for codes 97 and 99", () => {
    expect(getStateFromGSTIN("97AAAAA0000A1Z5")).toBe("Other Territory");
    expect(getStateFromGSTIN("99AAAAA0000A1Z5")).toBe("Centre Jurisdiction");
  });

  it("returns null for unknown state codes", () => {
    expect(getStateFromGSTIN("00AAAAA0000A1Z5")).toBeNull();
    expect(getStateFromGSTIN("39AAAAA0000A1Z5")).toBeNull();
    expect(getStateFromGSTIN("98AAAAA0000A1Z5")).toBeNull();
  });

  it("returns null for malformed input", () => {
    expect(getStateFromGSTIN("")).toBeNull();
    expect(getStateFromGSTIN("2")).toBeNull();
    expect(getStateFromGSTIN("A7AAAAA0000A1Z5")).toBeNull();
    expect(getStateFromGSTIN(null as unknown as string)).toBeNull();
  });
});
