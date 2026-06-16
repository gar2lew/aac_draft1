import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { Toolbar } from "./Toolbar";
import { MobileNav } from "./MobileNav";
import { MessageBar } from "./MessageBar";
import { CategoryTabs } from "./CategoryTabs";
import { AACBoard } from "./AACBoard";
import { PhraseBuilder } from "./PhraseBuilder";
import { ProfileManager } from "./ProfileManager";
import { SettingsPanel } from "./SettingsPanel";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { ButtonEditor } from "./ButtonEditor";
import { GridSizeSelector } from "./GridSizeSelector";
import { useViewportSize } from "@/hooks/useViewportSize";

export const Layout = () => {
  const { view, activeProfile, toast, dispatch } = useAAC();
  const { isMobile, isTablet } = useViewportSize();

  const themeClass =
    activeProfile?.theme === "high-contrast"
      ? "bg-white"
      : activeProfile?.theme === "soft"
      ? "bg-slate-100"
      : "bg-slate-50";

  // Toast auto-dismiss
  if (toast) {
    setTimeout(() => {
      dispatch({ type: "HIDE_TOAST" });
    }, 3000);
  }

  return (
    <div className={cn(
      "flex min-h-screen-dynamic flex-col",
      themeClass
    )}>
      <Toolbar />
      
      <main className={cn(
        "flex-1 px-safe",
        // Responsive padding - tighter on mobile
        isMobile ? "px-2 pb-20 pt-2" : isTablet ? "px-3 pb-4 pt-3" : "px-4 pb-6 pt-4",
        // Add bottom padding for mobile nav
        isMobile && "pb-[calc(5rem+env(safe-area-inset-bottom))]"
      )}>
        <div className={cn(
          "mx-auto w-full",
          // Responsive max width
          isTablet ? "max-w-3xl" : "max-w-7xl",
          // Responsive spacing
          isMobile ? "space-y-2" : "space-y-3 md:space-y-4"
        )}>
          {view === "board" && (
            <>
              <MessageBar />
              {!isMobile && <PhraseBuilder />}
              <div className={cn(
                "flex items-end gap-2 sm:gap-4",
                isMobile && "flex-col items-stretch"
              )}>
                <div className="flex-1 min-w-0">
                  <CategoryTabs />
                </div>
                {!isMobile && (
                  <div className="shrink-0">
                    <GridSizeSelector />
                  </div>
                )}
              </div>
              <AACBoard />
              {isMobile && <GridSizeSelector />}
            </>
          )}
          {view === "profiles" && <ProfileManager />}
          {view === "settings" && <SettingsPanel />}
          {view === "analytics" && <AnalyticsPanel />}
        </div>
      </main>
      
      <MobileNav />
      <ButtonEditor />

      {/* Toast notification */}
      {toast && (
        <div
          className={cn(
            "fixed left-1/2 z-50 -translate-x-1/2 transform rounded-full px-4 py-2 shadow-lg sm:px-6 sm:py-3",
            // Position above mobile nav or at bottom
            isMobile ? "bottom-24" : "bottom-8",
            toast.type === "success" && "bg-green-600 text-white",
            toast.type === "error" && "bg-red-600 text-white",
            toast.type === "warning" && "bg-amber-500 text-white",
            toast.type === "info" && "bg-slate-800 text-white"
          )}
          role="status"
          aria-live="polite"
        >
          <span className={cn(isMobile ? "text-sm" : "text-base")}>
            {toast.message}
          </span>
        </div>
      )}
    </div>
  );
};
