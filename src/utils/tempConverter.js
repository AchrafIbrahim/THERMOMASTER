//Formula
//Celsius as default
// F, R, K to C
// C to F, R, K

function fromCelsius(value, unit) {
  switch (unit) {
    case "C":
      return value;
    case "R":
      return value * (4 / 5);
    case "F":
      return value * (9 / 5) + 32;
    case "K":
      return value + 273.15;
    default:
      throw new Error("Unsupporter temperature unit");
  }
}

function toCelsius(value, unit) {
  switch (unit) {
    case "C":
      return value;
    case "R":
      return value * (5 / 4);
    case "F":
      return (value - 32) * (5 / 9);
    case "K":
      return value - 273.15;
    default:
      throw new Error("Unsupported temperature unit");
  }
}

export function convertTemperature(value, fromUnit, toUnit) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error("Invalid temperature value");
  }
  const celsius = toCelsius(value, fromUnit);
  return fromCelsius(celsius, toUnit);
}
