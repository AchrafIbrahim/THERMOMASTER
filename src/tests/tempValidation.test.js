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

//Negative unit test with min threshold
describe("Input Validation - Negative", () => {
  const invalidCases = [
    //empty and invalid temp value
    ["", "C", "F", "temperature"],
    ["  ", "C", "F", "temperature"],
    ["abc", "C", "F", "temperature"],
    ["123abc", "C", "F", "temperature"],
    //below threshold
    ["-274", "C", "F", "temperature"],
    ["-219", "R", "F", "temperature"],
    ["-460", "F", "F", "temperature"],
    ["-1", "K", "F", "temperature"],
    //missing unit
    ["24", "C", "", "tomUnit"],
    ["24", "", "R", "fromUnit"],
    ["24", "", "", "fromUnit"],
  ];

  it.each(invalidCases)("%s - should reject invalid input", (temperature, fromUnit, toUnit, errorField) => {
    const result = validateTemperatureForm(temperature, fromUnit, toUnit);
    expect(result[errorField]).not.toBe("");
  });
});
