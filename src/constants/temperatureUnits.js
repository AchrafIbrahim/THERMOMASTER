export const temperatureUnits = [
  {
    value: "C",
    label: "Celsius",
    symbol: "°C",
    min: -273.15,
    max: null,
  },
  {
    value: "R",
    label: "Réaumur",
    symbol: "°R",
    min: -218.52,
    max: null,
  },
  {
    value: "F",
    label: "Fahrenheit",
    symbol: "°F",
    min: -459.67,
    max: null,
  },
  {
    value: "K",
    label: "Kelvin",
    symbol: "K",
    min: 0,
    max: null,
  },
];

export const unitSymbols = Object.fromEntries(temperatureUnits.map((unit) => [unit.value, unit.symbol]));
