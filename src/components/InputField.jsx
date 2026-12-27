const base =
  "block w-full min-w-0 min-h-12 " +
  "rounded-[10px] border-[0.5px] border-neutral-black-light-active " +
  "bg-white px-4 py-3 text-left text-neutral-black " +
  "placeholder:text-neutral-black-light-active " +
  "transition-colors " +
  "focus:outline-none focus:border-neutral-black " +
  "focus-visible:ring-2 focus-visible:ring-neutral-black/20 " +
  "disabled:cursor-not-allowed disabled:opacity-60";

export function InputField({ className = "", error = false, ...props }) {
  return <input className={`${base} ${error ? "border-semantic-error focus:border-semantic-error" : ""} ${className}`} aria-invalid={error || undefined} {...props} />;
}
