//Formula
//Celsius as default
// F, R, K to C
// C to F, R, K
import { unitSymbols } from "../constants/temperatureUnits";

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

//Written formula array
const temperatureFormulas = [
  {
    from: "C",
    to: "F",
    formula: (value) => `(${value} x 9/5) + 32`,
  },
  {
    from: "C",
    to: "R",
    formula: (value) => `(${value} x 4/5)`,
  },
  {
    from: "C",
    to: "K",
    formula: (value) => `(${value} + 273.15)`,
  },
  {
    from: "R",
    to: "C",
    formula: (value) => `(${value} x 5/4)`,
  },
  {
    from: "R",
    to: "F",
    formula: (value) => `(${value} x 9/4) + 32`,
  },
  {
    from: "R",
    to: "K",
    formula: (value) => `(${value} x 5/4) + 273.15`,
  },
  {
    from: "F",
    to: "C",
    formula: (value) => `(${value} - 32) x 5/9`,
  },
  {
    from: "F",
    to: "R",
    formula: (value) => `(${value} - 32) x 4/9`,
  },
  {
    from: "F",
    to: "K",
    formula: (value) => `(${value} - 32) x 5/9 + 273.15`,
  },
  {
    from: "K",
    to: "C",
    formula: (value) => `(${value} - 273.15)`,
  },
  {
    from: "K",
    to: "F",
    formula: (value) => `(${value} - 273.15) x 9/5 + 32`,
  },
  {
    from: "K",
    to: "R",
    formula: (value) => `(${value} - 273.15) x 4/5`,
  },
];

export function convertTemperature(value, fromUnit, toUnit) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error("Invalid temperature value");
  }
  const celsius = toCelsius(value, fromUnit);
  return fromCelsius(celsius, toUnit);
}

export function getConversionFormula(value, fromUnit, toUnit) {
  if (fromUnit === toUnit) {
    return `${value} ${unitSymbols[fromUnit]} = ${value.toFixed(2)} ${unitSymbols[toUnit]}`;
  }

  const selectedFormula = temperatureFormulas.find((item) => item.from === fromUnit && item.to === toUnit);
  if (!selectedFormula) {
    return "";
  }

  const calculation = selectedFormula.formula(value);
  const result = convertTemperature(value, fromUnit, toUnit);
  return `${calculation} = ${result.toFixed(2)} ${unitSymbols[toUnit]}`;
}
