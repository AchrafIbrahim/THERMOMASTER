import { IconArrowDown } from "./icons/IconArrowDown";
import { IconArrowUp } from "./icons/IconArrowUp";
// import for state
import { useState, useRef, useEffect, use } from "react";

const base =
  "flex flex-row justify-between items-center " +
  "max-w-90 md:max-w-120 w-full min-h-12 md:min-h-11 h-full text-left px-4 py-3 rounded-[10px] " +
  "border-neutral-black-light-active border-[0.5px] text-neutral-black disabled:border-neutral-black-light-active disabled:opacity-60 cursor-pointer " +
  "focus:outline-hidden focus:border-neutral-black focus:border-[0.5px] transition-colors";

const basedropdownMenu = "absolute top-full left-0 z-10 " + "w-full overflow-hidden rounded-[10px] " + "border-[0.5px] border-neutral-black " + "bg-neutral-white text-neutral-black";

const temperatureUnits = [
  { label: "Celsius", value: "C" },
  { label: "Réaumur", value: "R" },
  { label: "Fahrenheit", value: "F" },
  { label: "Kelvin", value: "K" },
];

export function InputDropdown({ placeholder, value, onChange }) {
  //toggle dropdown variable
  const [isOpen, setIsOpen] = useState(false); //default condition is false
  //toggle
  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  //Select unit
  const handleSelectUnit = (unit) => {
    onChange(unit.value);
    setIsOpen(false);
  };

  const selectedUnit = temperatureUnits.find((unit) => unit.value === value);

  //close dropdown when click outside
  const dropdownRef = useRef(null);
  //Close dropdown when press esc button
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={dropdownRef} className="relative max-w-90 md:max-w-120 w-full">
      <button ref={triggerRef} type="button" className={base} onClick={toggleDropdown} aria-expanded={isOpen}>
        <span className={selectedUnit ? "text-neutral-black" : "text-neutral-black-light-active"}>{selectedUnit ? selectedUnit.label : placeholder}</span>
        {isOpen ? <IconArrowUp className="size-6 text-neutral-black" /> : <IconArrowDown className="size-6 text-neutral-black" />}
      </button>
      {isOpen && (
        <div className={basedropdownMenu}>
          {temperatureUnits.map((unit) => (
            <button key={unit.value} type="button" onClick={() => handleSelectUnit(unit)} className="text-body-medium block w-full px-4 py-3 text-left cursor-pointer hover:bg-neutral-white-active">
              {unit.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
