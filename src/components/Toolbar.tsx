import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { Button } from "./ui/Button";
import { LayoutGrid, Users, Settings, BarChart3, Plus } from "lucide-react";

const navItems = [
  { id: "board", label: "Board", icon: LayoutGrid },
  { id: "profiles", label: "Profiles", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

export const Toolbar = () => {
  const { view, activeProfile, dispatch } = useAAC();

  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b bg-white/95 px-4 py-3 shadow-sm backdrop-blur",
        activeProfile?.theme === "high-contrast" && "border-black bg-black text-white"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md">
            <span className="text-xl">💬</span>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight text-slate-900">SpeakBoard</h1>
            <p className="text-xs text-slate-500">AAC Communication System</p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 md:flex" role="tablist" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = view === item.id;
            return (
              <Button
                key={item.id}
                variant={isActive ? "primary" : "ghost"}
                size="sm"
                onClick={() => dispatch({ type: "SET_VIEW", payload: item.id as typeof view })}
                aria-selected={isActive}
                role="tab"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {view === "board" && activeProfile && (
            <Button variant="soft" size="sm" onClick={() => dispatch({ type: "OPEN_EDITOR", payload: { mode: "create" } })}>
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Button</span>
            </Button>
          )}
          <div className="md:hidden">
            {/* Mobile nav handled by bottom nav */}
          </div>
        </div>
      </div>
    </header>
  );
};
