import { useAAC } from "@/context/AACContext";
import { useMemo } from "react";
import { Select } from "./ui/Select";
import { Slider } from "./ui/Slider";
import { Toggle } from "./ui/Toggle";
import { Button } from "./ui/Button";
import type { UserProfile } from "@/types/aac";
import { useViewportSize } from "@/hooks/useViewportSize";
import { cn } from "@/utils/cn";

export const SettingsPanel = () => {
  const { view, activeProfile, voices, dispatch } = useAAC();
  const { isMobile } = useViewportSize();

  const voiceOptions = useMemo(() => {
    if (!activeProfile) return [];
    const localeVoices = voices.filter((v) => v.lang.toLowerCase().startsWith(activeProfile.voiceLocale.toLowerCase()));
    const opts = localeVoices.length
      ? localeVoices
      : voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
    return [
      { value: "", label: "Default voice" },
      ...opts.map((v) => ({ value: v.uri, label: `${v.name} (${v.lang})` })),
    ];
  }, [voices, activeProfile]);

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (!activeProfile) return;
    dispatch({ type: "UPDATE_PROFILE", payload: { id: activeProfile.id, updates } });
  };

  if (view !== "settings") return null;

  if (!activeProfile) {
    return (
      <div className="rounded-2xl bg-slate-50 p-6 text-center sm:rounded-3xl sm:p-8">
        <p className="text-slate-500">Select a profile to change settings.</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", isMobile ? "space-y-4" : "space-y-6")}>
      <div>
        <h2 className={cn(
          "font-bold text-slate-900",
          isMobile ? "text-xl" : "text-2xl"
        )}>Settings</h2>
        <p className="text-slate-500 text-sm sm:text-base">Customise communication and display preferences</p>
      </div>

      <div className={cn(
        "grid gap-4",
        isMobile ? "grid-cols-1" : "lg:grid-cols-2 lg:gap-6"
      )}>
        {/* Voice & Speech */}
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">
          <h3 className={cn(
            "mb-4 font-semibold text-slate-900",
            isMobile ? "text-base" : "text-lg"
          )}>Voice & Speech</h3>
          <div className="space-y-4 sm:space-y-5">
            <Select
              label="Voice Language"
              value={activeProfile.voiceLocale}
              onChange={(e) => updateProfile({ voiceLocale: e.target.value })}
              options={[
                { value: "en-AU", label: "English (Australia)" },
                { value: "en-GB", label: "English (UK)" },
                { value: "en-US", label: "English (US)" },
              ]}
            />
            <Select
              label="Voice"
              value={activeProfile.voiceUri || ""}
              onChange={(e) => updateProfile({ voiceUri: e.target.value || undefined })}
              options={voiceOptions}
            />
            <Slider
              label="Speech Rate"
              min={0.5}
              max={2}
              step={0.1}
              value={activeProfile.speechRate}
              onChange={(v) => updateProfile({ speechRate: v })}
              formatValue={(v) => `${v.toFixed(1)}x`}
            />
            <Slider
              label="Pitch"
              min={0.5}
              max={2}
              step={0.1}
              value={activeProfile.speechPitch}
              onChange={(v) => updateProfile({ speechPitch: v })}
            />
            <Slider
              label="Volume"
              min={0}
              max={1}
              step={0.05}
              value={activeProfile.speechVolume}
              onChange={(v) => updateProfile({ speechVolume: v })}
              formatValue={(v) => `${Math.round(v * 100)}%`}
            />
            <Toggle
              label="Auto-speak buttons"
              checked={activeProfile.autoSpeak}
              onChange={(v) => updateProfile({ autoSpeak: v })}
              description="Speak each button immediately when tapped"
            />
          </div>
        </section>

        {/* Display & Accessibility */}
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">
          <h3 className={cn(
            "mb-4 font-semibold text-slate-900",
            isMobile ? "text-base" : "text-lg"
          )}>Display & Accessibility</h3>
          <div className="space-y-4 sm:space-y-5">
            <Select
              label="Grid Size"
              value={String(activeProfile.preferredGridSize)}
              onChange={(e) => updateProfile({ preferredGridSize: parseInt(e.target.value) as UserProfile["preferredGridSize"] })}
              options={[
                { value: "2", label: "2 × 2 (4 buttons)" },
                { value: "3", label: "3 × 3 (9 buttons)" },
                { value: "4", label: "4 × 4 (16 buttons)" },
                { value: "5", label: "5 × 5 (25 buttons)" },
                { value: "6", label: "6 × 6 (36 buttons)" },
              ]}
            />
            <Select
              label="Text Size"
              value={activeProfile.textSize}
              onChange={(e) => updateProfile({ textSize: e.target.value as UserProfile["textSize"] })}
              options={[
                { value: "small", label: "Small" },
                { value: "medium", label: "Medium" },
                { value: "large", label: "Large" },
                { value: "extra-large", label: "Extra Large" },
              ]}
            />
            <Select
              label="Theme"
              value={activeProfile.theme}
              onChange={(e) => updateProfile({ theme: e.target.value as UserProfile["theme"] })}
              options={[
                { value: "light", label: "Light" },
                { value: "soft", label: "Soft" },
                { value: "high-contrast", label: "High Contrast" },
              ]}
            />
            <Toggle
              label="Reduced Motion"
              checked={activeProfile.reducedMotion}
              onChange={(v) => updateProfile({ reducedMotion: v })}
              description="Reduce animations throughout the app"
            />
            <Toggle
              label="Colour Blind Friendly"
              checked={activeProfile.colorBlindMode}
              onChange={(v) => updateProfile({ colorBlindMode: v })}
              description="Use patterns and labels to distinguish categories"
            />
          </div>
        </section>
      </div>

      {/* Data Management */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-2xl sm:p-5">
        <h3 className={cn(
          "mb-4 font-semibold text-slate-900",
          isMobile ? "text-base" : "text-lg"
        )}>Data</h3>
        <div className={cn(
          "flex gap-2",
          isMobile ? "flex-col" : "flex-row flex-wrap"
        )}>
          <Button
            variant="secondary"
            size={isMobile ? "md" : "md"}
            onClick={() => {
              if (confirm("Reset all analytics for this profile?")) {
                dispatch({ type: "RESET_ANALYTICS", payload: activeProfile.id });
              }
            }}
          >
            Reset Profile Analytics
          </Button>
          <Button
            variant="danger"
            size={isMobile ? "md" : "md"}
            onClick={() => {
              if (confirm("Reset all app data? This cannot be undone.")) {
                localStorage.clear();
                window.location.reload();
              }
            }}
          >
            Reset All Data
          </Button>
        </div>
      </div>
    </div>
  );
};
