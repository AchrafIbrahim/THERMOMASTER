import { temperatureUnits } from "../constants/temperatureUnits";

export function validateTemperatureForm(temperature, fromUnit, toUnit) {
  const errors = {
    temperature: "",
    fromUnit: "",
    toUnit: "",
  };
  if (temperature.trim() === "") {
    errors.temperature = "Please enter temperature value.";
  } else if (!Number.isFinite(Number(temperature))) {
    errors.temperature = "Please enter a valid number";
  }

  //validate null input
  if (!fromUnit) {
    errors.fromUnit = "Select source unit.";
  }
  if (!toUnit) {
    errors.toUnit = "Select target unit.";
  }

  //validate min threshold
  if (!errors.temperature && !errors.fromUnit) {
    const selectedUnit = temperatureUnits.find((unit) => unit.value === fromUnit);
    const numericTemperature = Number(temperature);

    if (selectedUnit && numericTemperature < selectedUnit.min) {
      errors.temperature = `Minimum temperature for ${selectedUnit.label} is ` + `${selectedUnit.min} ${selectedUnit.symbol}.`;
    }
  }

  return errors;
}
