import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { Button } from "./ui/Button";
import { LayoutGrid, Users, Settings, BarChart3, Plus, MessageSquare } from "lucide-react";
import { useViewportSize } from "@/hooks/useViewportSize";

const navItems = [
  { id: "board", label: "Board", icon: LayoutGrid },
  { id: "profiles", label: "Profiles", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

export const Toolbar = () => {
  const { view, activeProfile, dispatch } = useAAC();
  const { isMobile, isSmallPhone } = useViewportSize();

  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b bg-white/95 shadow-sm backdrop-blur pt-safe",
        // Responsive padding
        isMobile ? "px-2 py-2" : "px-4 py-3",
        activeProfile?.theme === "high-contrast" && "border-black bg-black text-white"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className={cn(
            "flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md",
            isMobile ? "h-8 w-8" : "h-10 w-10"
          )}>
            <MessageSquare className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
          </div>
          <div className={cn(isSmallPhone && "hidden")}>
            <h1 className={cn(
              "font-bold leading-tight text-slate-900",
              isMobile ? "text-base" : "text-lg"
            )}>
              SpeakBoard
            </h1>
            {!isMobile && (
              <p className="text-xs text-slate-500">AAC Communication System</p>
            )}
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav 
          className="hidden items-center gap-1 md:flex" 
          role="tablist" 
          aria-label="Main navigation"
        >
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

        {/* Action buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Profile indicator - mobile */}
          {isMobile && activeProfile && (
            <button
              onClick={() => dispatch({ type: "SET_VIEW", payload: "profiles" })}
              className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-2 py-1.5 text-sm font-medium text-slate-700"
            >
              <Users className="h-4 w-4" />
              <span className="max-w-[60px] truncate">{activeProfile.name}</span>
            </button>
          )}
          
          {/* Add button */}
          {view === "board" && activeProfile && (
            <Button 
              variant="soft" 
              size={isMobile ? "sm" : "md"}
              onClick={() => dispatch({ type: "OPEN_EDITOR", payload: { mode: "create" } })}
              className="touch-target-aac"
            >
              <Plus className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
              <span className={cn(isMobile ? "sr-only" : "hidden sm:inline")}>
                Add Button
              </span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};
