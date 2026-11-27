import { ORDER, VIEWS } from '../camera/presets';
import type { View } from '../camera/presets';

/** Floating dropdown that switches the active camera preset. */
export function ViewSelect({ value, onChange }: { value: View; onChange: (view: View) => void }) {
  return (
    <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2 rounded-lg border border-[#d3d8dd] bg-white/90 px-2.5 py-2 backdrop-blur">
      <label
        htmlFor="view-select"
        className="text-[11px] font-semibold tracking-[0.08em] text-[#6b737c] uppercase"
      >
        View
      </label>
      <select
        id="view-select"
        value={value}
        onChange={(event) => onChange(event.target.value as View)}
        className="rounded-md border border-[#c6ccd2] bg-white px-2 py-1 text-[13px] text-[#1c2024]"
      >
        {ORDER.map((key) => (
          <option key={key} value={key}>
            {VIEWS[key].label}
          </option>
        ))}
      </select>
    </div>
  );
}
