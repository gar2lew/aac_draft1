import type { AppSettings, ButtonAnalytics } from "@/types/aac";

const SETTINGS_KEY = "aac_app_settings_v1";
const ANALYTICS_KEY = "aac_app_analytics_v1";

export const loadSettings = (): AppSettings | null => {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    // Restore Sets if needed
    return parsed;
  } catch {
    return null;
  }
};

export const saveSettings = (settings: AppSettings): void => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error("Failed to save settings", e);
  }
};

export const loadAnalytics = (): Record<string, ButtonAnalytics[]> => {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
};

export const saveAnalytics = (analytics: Record<string, ButtonAnalytics[]>): void => {
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(analytics));
  } catch (e) {
    console.error("Failed to save analytics", e);
  }
};

export const exportToJSON = (data: unknown, fileName: string): void => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
};

export const readJSONFile = (file: File): Promise<unknown> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        resolve(JSON.parse(reader.result as string));
      } catch (e) {
        reject(e);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
