import { cn } from "@/utils/cn";
import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button } from "./Button";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  footer?: ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children, size = "md", footer }: ModalProps) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" 
        onClick={onClose} 
        aria-hidden="true" 
      />
      
      {/* Modal content - slides up on mobile */}
      <div
        className={cn(
          "relative z-10 flex max-h-[95vh] w-full flex-col overflow-hidden bg-white shadow-2xl",
          // Mobile: full-width, rounded top corners, slides from bottom
          "rounded-t-2xl sm:rounded-2xl md:rounded-3xl",
          // Safe area padding for notched devices
          "pb-safe",
          // Size variants (only apply max-width on larger screens)
          {
            "sm:max-w-md": size === "sm",
            "sm:max-w-2xl": size === "md",
            "sm:max-w-4xl": size === "lg",
            "sm:max-w-6xl": size === "xl",
          }
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 sm:px-6 sm:py-4">
          <h2 className="text-lg font-semibold text-slate-900 sm:text-xl" id="modal-title">
            {title}
          </h2>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose} 
            aria-label="Close dialog"
            className="touch-target-aac"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Content - scrollable */}
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6">
          {children}
        </div>
        
        {/* Footer */}
        {footer && (
          <div className="border-t border-slate-100 px-4 py-3 sm:px-6 sm:py-4">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
