import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { LayoutGrid, Users, Settings, BarChart3 } from "lucide-react";
import { useViewportSize } from "@/hooks/useViewportSize";

const navItems = [
  { id: "board", label: "Board", icon: LayoutGrid },
  { id: "profiles", label: "Profiles", icon: Users },
  { id: "analytics", label: "Stats", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

export const MobileNav = () => {
  const { view, dispatch } = useAAC();
  const { isMobile, isSmallPhone } = useViewportSize();

  // Only show on mobile/tablet
  if (!isMobile) return null;

  return (
    <nav
      className={cn(
        "fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur px-safe pb-safe",
        "shadow-[0_-2px_10px_rgba(0,0,0,0.05)]"
      )}
      role="tablist"
      aria-label="Mobile navigation"
    >
      <div className={cn(
        "mx-auto flex justify-around",
        isSmallPhone ? "px-1 py-1" : "px-2 py-1.5"
      )}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = view === item.id;
          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => dispatch({ type: "SET_VIEW", payload: item.id as typeof view })}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                // Touch target sizing
                "min-h-[56px] min-w-[56px]",
                isActive 
                  ? "text-blue-600" 
                  : "text-slate-500 hover:text-slate-700 active:bg-slate-100"
              )}
            >
              <Icon className={cn(
                isSmallPhone ? "h-5 w-5" : "h-6 w-6",
                isActive && "scale-110"
              )} />
              <span className={cn(
                isSmallPhone ? "text-[10px]" : "text-xs"
              )}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
