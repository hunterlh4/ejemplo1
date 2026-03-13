import { cn } from "../lib/utils";

/**
 * Generic pill-style selector used for Connectivity and Edition.
 */
export function PillSelector({ label, options, selected, onChange }) {
  return (
    <div>
      <p className="text-sm font-semibold text-gray-700 mb-2">{label}</p>
      <div className="flex gap-2 flex-wrap">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              "px-4 py-1.5 rounded-full border text-sm font-medium cursor-pointer transition-all duration-150",
              selected === opt.value
                ? "bg-brand-600 text-white border-brand-600 shadow"
                : "border-gray-300 hover:border-brand-500 hover:text-brand-600"
            )}
          >
            {opt.icon && <i className={`${opt.icon} mr-1.5 text-xs`} />}
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Color dot selector.
 */
export function ColorSelector({ colors, selected, onChange }) {
  return (
    <div>
      <p className="text-sm font-semibold text-gray-700 mb-2">
        Color: <span className="font-normal text-gray-500">{selected}</span>
      </p>
      <div className="flex gap-3">
        {colors.map((c) => (
          <button
            key={c.name}
            title={c.name}
            onClick={() => onChange(c.name)}
            className={cn(
              "w-8 h-8 rounded-full border-2 border-white shadow cursor-pointer transition-all duration-150",
              selected === c.name && "outline outline-2 outline-brand-500 outline-offset-2"
            )}
            style={{ background: c.hex }}
          />
        ))}
      </div>
    </div>
  );
}
