import { it, expect, describe } from "vitest";
// expect allowed us to check if the code is correct
// describe group test together
import { formatMoney } from "./money";

describe("formatMoney", () => {
  it("format 1999 as $19.99", () => {
    expect(formatMoney(1999)).toBe("$19.99"); // .toBe() is the expected return value
  });
  it("2 number bahind decimal", () => {
    expect(formatMoney(1090)).toBe("$10.90"); // .toBe() is the expected return value
    expect(formatMoney(100)).toBe("$1.00"); // .toBe() is the expected return value
  });
});

// this is a unit test
// it(test name, function)
// it("format 1999 as $19.99", () => {
//   expect(formatMoney(1999)).toBe("$19.99"); // .toBe() is the expected return value
// });
// it("2 number bahind decimal", () => {
//   expect(formatMoney(1090)).toBe("$10.90"); // .toBe() is the expected return value
//   expect(formatMoney(100)).toBe("$1.00"); // .toBe() is the expected return value
// });
