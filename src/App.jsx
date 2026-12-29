import { Button } from "./components/Button";
import { InputField } from "./components/InputField";
import { InputDropdown } from "./components/InputDropdown";
import { useState } from "react";
//Converter logic
import { convertTemperature, getConversionFormula } from "./utils/tempConverter";
//Temperature unit variabel
import { temperatureUnits, unitSymbols } from "./constants/temperatureUnits";
//Validate
import { validateTemperatureForm } from "./utils/temperatureValidation";

function App() {
  const [fromUnit, setFromUnit] = useState(null);
  const [toUnit, setToUnit] = useState(null);
  const [temperature, setTemperature] = useState("");
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({
    temperature: "",
    fromUnit: "",
    toUnit: "",
  });

  //click convert
  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validateTemperatureForm(temperature, fromUnit, toUnit);

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((message) => message !== "");

    if (hasErrors) return;

    try {
      const numericTemperature = Number(temperature);
      const converted = convertTemperature(numericTemperature, fromUnit, toUnit);
      const formula = getConversionFormula(numericTemperature, fromUnit, toUnit);
      setResult({
        inputValue: numericTemperature,
        fromUnit,
        outputValue: converted,
        toUnit,
        formula,
      });
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        temperature: err.message,
      }));
    }
  };

  return (
    <main className="flex min-h-dvh w-full flex-col items-center px-4 py-8 md:px-8 md:py-12 lg:px-12 lg:py-16">
      <div className="flex w-full max-w-5xl flex-col items-center gap-8">
        <h1 className="text-title-xl text-center text-neutral-black">THERMOMASTER</h1>
        <div className="w-full max-w-3xl">
          <form onSubmit={handleSubmit} className="grid w-full grid-cols-2 gap-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-start">
            <div className="col-span-2 min-w-0 lg:col-span-1">
              <InputField
                type="number"
                placeholder="0.00"
                step="any"
                value={temperature}
                error={Boolean(errors.temperature)}
                aria-describedby={errors.temperature ? "temperature-error" : undefined}
                onChange={(event) => {
                  setTemperature(event.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    temperature: "",
                  }));
                }}
              />
              <div className="lg:mt-1 lg:min-h-5">
                {errors.temperature && (
                  <p id="temperature-error" className="mt-1 text-xs text-semantic-error lg:mt-0" role="alert">
                    {errors.temperature}
                  </p>
                )}
              </div>
            </div>
            <div className="min-w-0">
              <InputDropdown
                placeholder="From unit"
                value={fromUnit}
                error={Boolean(errors.fromUnit)}
                onChange={(value) => {
                  setFromUnit(value);

                  setErrors((prev) => ({
                    ...prev,
                    fromUnit: "",
                  }));
                }}
              />
              <div className="lg:mt-1 lg:min-h-5">
                {errors.fromUnit && (
                  <p id="temperature-error" className="mt-1 text-xs text-semantic-error lg:mt-0" role="alert">
                    {errors.fromUnit}
                  </p>
                )}
              </div>
            </div>
            <div className="min-w-0">
              <InputDropdown
                placeholder="To unit"
                value={toUnit}
                error={Boolean(errors.toUnit)}
                onChange={(value) => {
                  setToUnit(value);

                  setErrors((prev) => ({
                    ...prev,
                    toUnit: "",
                  }));
                }}
              />
              <div className="lg:mt-1 lg:min-h-5">
                {errors.toUnit && (
                  <p id="temperature-error" className="mt-1 text-xs text-semantic-error lg:mt-0" role="alert">
                    {errors.toUnit}
                  </p>
                )}
              </div>
            </div>

            <Button type="submit" className="col-span-2 lg:col-span-1">
              Convert
            </Button>
          </form>
          <div className="mt-4 flex min-h-24 w-full flex-col items-center justify-center gap-3 rounded-[10px] border border-dashed border-neutral-black-light-active px-4 py-5 text-center">
            {result !== null ? (
              <>
                {/* Conversion Result */}
                <p className="text-body-xl text-neutral-black">
                  {result.inputValue} {unitSymbols[result.fromUnit]} is {result.outputValue.toFixed(2)} {unitSymbols[result.toUnit]}
                </p>

                {/* Conversion Formula */}
                {result.formula && <p className="text-body-small text-semantic-neutral">Formula: {result.formula}</p>}
              </>
            ) : (
              <p className="text-neutral-black-light-active">Result shows here</p>
            )}
          </div>
        </div>
      </div>
      <footer className="mt-auto pt-12 text-center text-caption-small"> Designed by Ibrah Maula</footer>
    </main>
  );
}

export default App;
