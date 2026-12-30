import { convertTemperature } from "../utils/tempConverter";
import { describe, it, expect } from "vitest";

describe("Temperature Conversion", () => {
  const testCases = [
    ["C", "C", 25, 25],
    ["C", "R", 25, 20],
    ["C", "F", 25, 77],
    ["C", "K", 25, 298.15],
    ["R", "C", 20, 25],
    ["R", "R", 20, 20],
    ["R", "F", 20, 77],
    ["R", "K", 20, 298.15],
    ["F", "C", 77, 25],
    ["F", "R", 77, 20],
    ["F", "F", 77, 77],
    ["F", "K", 77, 298.15],
    ["K", "C", 298.15, 25],
    ["K", "R", 298.15, 20],
    ["K", "F", 298.15, 77],
    ["K", "K", 298.15, 298.15],
  ];

  it.each(testCases)("convert %s to %s", (from, to, input, expected) => {
    const result = convertTemperature(input, from, to);
    expect(result).toBeCloseTo(expected, 8);
  });
});
