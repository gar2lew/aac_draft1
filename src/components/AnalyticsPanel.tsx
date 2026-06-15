import { useAAC } from "@/context/AACContext";
import { useMemo } from "react";
import { categoryMap } from "@/data/categories";
import { BarChart3, Clock, MousePointer } from "lucide-react";

export const AnalyticsPanel = () => {
  const { view, activeProfile, analytics, sessionStart, getAnalyticsForProfile } = useAAC();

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
      .map(([category, presses]) => ({ category, presses, name: categoryMap.get(category as import("@/types/aac").CategoryId)?.name || category }))
      .sort((a, b) => b.presses - a.presses);
  }, [profileAnalytics]);

  const sessionDuration = Math.floor((Date.now() - sessionStart) / 1000);
  const totalPresses = profileAnalytics.reduce((sum, a) => sum + a.presses, 0);

  if (view !== "analytics") return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Analytics</h2>
        <p className="text-slate-500">Educational usage insights (stored locally)</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <MousePointer className="h-5 w-5" />
            <span className="text-sm font-medium">Total Presses</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalPresses}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <BarChart3 className="h-5 w-5" />
            <span className="text-sm font-medium">Unique Buttons</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{profileAnalytics.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <Clock className="h-5 w-5" />
            <span className="text-sm font-medium">Session Time</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{formatDuration(sessionDuration)}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Most Used Buttons</h3>
          {topButtons.length === 0 ? (
            <p className="text-slate-500">No usage data yet.</p>
          ) : (
            <ol className="space-y-2">
              {topButtons.map((item, index) => (
                <li key={item.buttonId} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                      {index + 1}
                    </span>
                    <span className="font-medium text-slate-900">{item.label}</span>
                  </div>
                  <span className="font-semibold text-slate-600">{item.presses}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Most Used Categories</h3>
          {categoryStats.length === 0 ? (
            <p className="text-slate-500">No usage data yet.</p>
          ) : (
            <ol className="space-y-2">
              {categoryStats.map((item, index) => (
                <li key={item.category} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                      {index + 1}
                    </span>
                    <span className="font-medium text-slate-900">{item.name}</span>
                  </div>
                  <span className="font-semibold text-slate-600">{item.presses}</span>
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
