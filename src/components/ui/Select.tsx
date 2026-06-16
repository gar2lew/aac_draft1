import { cn } from "@/utils/cn";
import { forwardRef, type SelectHTMLAttributes } from "react";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({ label, options, error, className, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor={props.id}>
          {label}
        </label>
      )}
      <select
        ref={ref}
        className={cn(
          // Base styles with responsive sizing
          "w-full rounded-lg border border-slate-200 bg-white text-slate-900",
          "focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20",
          // Responsive padding and text
          "px-3 py-2.5 text-base sm:rounded-xl sm:px-4 sm:py-3",
          // Ensure touch-friendly height
          "min-h-[44px]",
          // iOS specific - prevent zoom on focus
          "text-[16px] sm:text-base",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
          className
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
});
Select.displayName = "Select";
