import { cn } from "@/utils/cn";

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
}

export const Toggle = ({ label, checked, onChange, description }: ToggleProps) => {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          // Base styles with touch-friendly sizing
          "relative inline-flex shrink-0 items-center rounded-full transition-colors",
          "focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40",
          // Touch-friendly size (44px width minimum for WCAG)
          "h-7 w-12 sm:h-7 sm:w-12",
          checked ? "bg-blue-600" : "bg-slate-300"
        )}
      >
        <span
          className={cn(
            "inline-block transform rounded-full bg-white shadow transition-transform",
            // Responsive thumb size
            "h-5 w-5",
            checked ? "translate-x-6" : "translate-x-1"
          )}
        />
      </button>
      <div className="flex flex-col">
        <span className="text-sm font-medium text-slate-900">{label}</span>
        {description && <span className="text-xs text-slate-500 sm:text-sm">{description}</span>}
      </div>
    </label>
  );
};
