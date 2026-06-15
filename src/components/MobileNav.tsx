import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { LayoutGrid, Users, Settings, BarChart3 } from "lucide-react";

const navItems = [
  { id: "board", label: "Board", icon: LayoutGrid },
  { id: "profiles", label: "Profiles", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

export const MobileNav = () => {
  const { view, dispatch } = useAAC();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white px-2 pb-safe pt-2 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] md:hidden"
      role="tablist"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto flex max-w-md justify-around">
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
                "flex flex-1 flex-col items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                isActive ? "text-blue-600" : "text-slate-500 hover:text-slate-700"
              )}
            >
              <Icon className="h-6 w-6" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
