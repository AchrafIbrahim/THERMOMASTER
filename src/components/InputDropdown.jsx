import { IconArrowDown } from "./icons/IconArrowDown";
import { IconArrowUp } from "./icons/IconArrowUp";

const base =
  "flex flex-row justify-between items-center " +
  "max-w-90 md:max-w-120 w-full min-h-12 md:min-h-11 h-full text-left px-4 py-3 rounded-[10px] " +
  "border-neutral-black-light-active border-[0.5px] text-neutral-black disabled:border-neutral-black-light-active disabled:opacity-60 cursor-pointer " +
  "focus:outline-hidden focus:border-neutral-black focus:border-[0.5px] transition-colors";

export function InputDropdown() {
  return (
    <button type="button" className={base}>
      <span className="text-neutral-black-light-active">From unit</span>
      <IconArrowDown className="size-6 text-neutral-black"></IconArrowDown>
    </button>
  );
}
