import { useAAC } from "@/context/AACContext";
import { useMemo } from "react";
import { categoryMap } from "@/data/categories";
import { BarChart3, Clock, MousePointer } from "lucide-react";
import { useViewportSize } from "@/hooks/useViewportSize";
import { cn } from "@/utils/cn";
import type { CategoryId } from "@/types/aac";

export const AnalyticsPanel = () => {
  const { view, activeProfile, analytics, sessionStart, getAnalyticsForProfile } = useAAC();
  const { isMobile } = useViewportSize();

  const profileAnalytics = useMemo(
    () => (activeProfile ? getAnalyticsForProfile(activeProfile.id) : []),
    [activeProfile, getAnalyticsForProfile, analytics]
  );

  const topButtons = useMemo(
    () => [...profileAnalytics].sort((a, b) => b.presses - a.presses).slice(0, 10),
    [profileAnalytics]
  );

  const categoryStats = useMemo(() => {
    const map: Record<string, number> = {};
    profileAnalytics.forEach((a) => {
      map[a.category] = (map[a.category] || 0) + a.presses;
    });
    return Object.entries(map)
      .map(([category, presses]) => ({ 
        category, 
        presses, 
        name: categoryMap.get(category as CategoryId)?.name || category 
      }))
      .sort((a, b) => b.presses - a.presses);
  }, [profileAnalytics]);

  const sessionDuration = Math.floor((Date.now() - sessionStart) / 1000);
  const totalPresses = profileAnalytics.reduce((sum, a) => sum + a.presses, 0);

  if (view !== "analytics") return null;

  return (
    <div className={cn("space-y-4", isMobile ? "space-y-4" : "space-y-6")}>
      <div>
        <h2 className={cn(
          "font-bold text-slate-900",
          isMobile ? "text-xl" : "text-2xl"
        )}>Analytics</h2>
        <p className="text-slate-500 text-sm sm:text-base">Educational usage insights (stored locally)</p>
      </div>

      {/* Stats cards */}
      <div className={cn(
        "grid gap-3",
        isMobile ? "grid-cols-1" : "sm:grid-cols-3 sm:gap-4"
      )}>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <MousePointer className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
            <span className="text-sm font-medium">Total Presses</span>
          </div>
          <p className={cn(
            "font-bold text-slate-900",
            isMobile ? "text-2xl" : "text-3xl"
          )}>{totalPresses}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <BarChart3 className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
            <span className="text-sm font-medium">Unique Buttons</span>
          </div>
          <p className={cn(
            "font-bold text-slate-900",
            isMobile ? "text-2xl" : "text-3xl"
          )}>{profileAnalytics.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <Clock className={cn(isMobile ? "h-4 w-4" : "h-5 w-5")} />
            <span className="text-sm font-medium">Session Time</span>
          </div>
          <p className={cn(
            "font-bold text-slate-900",
            isMobile ? "text-2xl" : "text-3xl"
          )}>{formatDuration(sessionDuration)}</p>
        </div>
      </div>

      {/* Detail sections */}
      <div className={cn(
        "grid gap-4",
        isMobile ? "grid-cols-1" : "lg:grid-cols-2 lg:gap-6"
      )}>
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">
          <h3 className={cn(
            "mb-4 font-semibold text-slate-900",
            isMobile ? "text-base" : "text-lg"
          )}>Most Used Buttons</h3>
          {topButtons.length === 0 ? (
            <p className="text-slate-500 text-sm">No usage data yet.</p>
          ) : (
            <ol className="space-y-2">
              {topButtons.map((item, index) => (
                <li key={item.buttonId} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 sm:rounded-xl sm:px-4 sm:py-3">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className={cn(
                      "flex items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700",
                      isMobile ? "h-5 w-5 text-xs" : "h-6 w-6 text-xs"
                    )}>
                      {index + 1}
                    </span>
                    <span className={cn(
                      "font-medium text-slate-900",
                      isMobile ? "text-sm" : "text-base"
                    )}>{item.label}</span>
                  </div>
                  <span className={cn(
                    "font-semibold text-slate-600",
                    isMobile ? "text-sm" : "text-base"
                  )}>{item.presses}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">
          <h3 className={cn(
            "mb-4 font-semibold text-slate-900",
            isMobile ? "text-base" : "text-lg"
          )}>Most Used Categories</h3>
          {categoryStats.length === 0 ? (
            <p className="text-slate-500 text-sm">No usage data yet.</p>
          ) : (
            <ol className="space-y-2">
              {categoryStats.map((item, index) => (
                <li key={item.category} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 sm:rounded-xl sm:px-4 sm:py-3">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className={cn(
                      "flex items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700",
                      isMobile ? "h-5 w-5 text-xs" : "h-6 w-6 text-xs"
                    )}>
                      {index + 1}
                    </span>
                    <span className={cn(
                      "font-medium text-slate-900",
                      isMobile ? "text-sm" : "text-base"
                    )}>{item.name}</span>
                  </div>
                  <span className={cn(
                    "font-semibold text-slate-600",
                    isMobile ? "text-sm" : "text-base"
                  )}>{item.presses}</span>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </div>
  );
};

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs.toString().padStart(2, "0")}s`;
}
