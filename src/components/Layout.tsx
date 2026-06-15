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

export const Layout = () => {
  const { view, activeProfile, toast } = useAAC();

  const themeClass =
    activeProfile?.theme === "high-contrast"
      ? "bg-white"
      : activeProfile?.theme === "soft"
      ? "bg-slate-50"
      : "bg-slate-50/80";

  return (
    <div className={cn("flex min-h-screen flex-col", themeClass)}>
      <Toolbar />
      <main className="flex-1 px-4 pb-24 pt-4 md:pb-6">
        <div className="mx-auto max-w-7xl space-y-4">
          {view === "board" && (
            <>
              <MessageBar />
              <PhraseBuilder />
              <div className="flex items-end gap-4">
                <div className="flex-1">
                  <CategoryTabs />
                </div>
                <div className="hidden shrink-0 sm:block">
                  <GridSizeSelector />
                </div>
              </div>
              <AACBoard />
            </>
          )}
          {view === "profiles" && <ProfileManager />}
          {view === "settings" && <SettingsPanel />}
          {view === "analytics" && <AnalyticsPanel />}
        </div>
      </main>
      <MobileNav />
      <ButtonEditor />

      {toast && (
        <div
          className={cn(
            "fixed bottom-24 left-1/2 z-50 -translate-x-1/2 transform rounded-full px-6 py-3 shadow-lg md:bottom-8",
            toast.type === "success" && "bg-green-600 text-white",
            toast.type === "error" && "bg-red-600 text-white",
            toast.type === "warning" && "bg-amber-500 text-white",
            toast.type === "info" && "bg-slate-800 text-white"
          )}
          role="status"
          aria-live="polite"
        >
          {toast.message}
        </div>
      )}
    </div>
  );
};
