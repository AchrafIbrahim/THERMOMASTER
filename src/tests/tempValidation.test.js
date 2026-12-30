import { describe, it, expect } from "vitest";
import { validateTemperatureForm } from "../utils/temperatureValidation";

//Positive unit test with min threshold
describe("Input validation - Positive", () => {
  const validCases = [
    ["0", "C", "R"],
    ["36.5", "C", "F"],
    ["-40", "C", "K"],
    ["-273.15", "C", "C"],
    ["0", "K", "C"],
    ["-218.52", "R", "C"],
    ["-459.67", "F", "C"],
  ];

  it.each(validCases)("should accept %s from %s to %s", (temperature, fromUnit, toUnit) => {
    const result = validateTemperatureForm(temperature, fromUnit, toUnit);
    expect(result).toEqual({
      temperature: "",
      fromUnit: "",
      toUnit: "",
    });
  });
});
