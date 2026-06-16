import { cn } from "@/utils/cn";
import { forwardRef, type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, className, ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-slate-700" htmlFor={props.id}>
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={cn(
          // Base styles with responsive sizing
          "w-full rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400",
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
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
});
Input.displayName = "Input";
