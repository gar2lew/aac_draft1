import { cn } from "@/utils/cn";
import { forwardRef, type ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost" | "outline" | "soft";
  size?: "sm" | "md" | "lg" | "xl";
  isActive?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", isActive, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
          {
            "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200": variant === "primary",
            "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 shadow-sm": variant === "secondary",
            "bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-200": variant === "danger",
            "bg-transparent text-slate-600 hover:bg-slate-100": variant === "ghost",
            "bg-transparent border-2 border-slate-200 text-slate-700 hover:border-blue-400 hover:text-blue-700": variant === "outline",
            "bg-blue-50 text-blue-700 hover:bg-blue-100": variant === "soft",
          },
          {
            "px-3 py-1.5 text-sm": size === "sm",
            "px-4 py-2.5 text-base": size === "md",
            "px-5 py-3 text-lg": size === "lg",
            "px-6 py-4 text-xl": size === "xl",
          },
          isActive && "ring-4 ring-blue-500/30",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
