import { cn } from "@/utils/cn";

interface SliderProps {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
}

export const Slider = ({ label, min, max, step, value, onChange, formatValue }: SliderProps) => {
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm font-medium text-slate-700">{label}</label>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-sm font-medium text-slate-700">
          {formatValue ? formatValue(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className={cn(
          // Increased height for better touch targeting
          "h-4 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-blue-600",
          "focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40",
          // Make the track taller on touch devices
          "touch-action-manipulation"
        )}
        style={{
          // Webkit slider thumb sizing
          WebkitAppearance: "none",
        }}
      />
    </div>
  );
};
