import { useAAC } from "@/context/AACContext";
import { useMemo } from "react";
import { Select } from "./ui/Select";
import { Slider } from "./ui/Slider";
import { Toggle } from "./ui/Toggle";
import { Button } from "./ui/Button";
import type { UserProfile } from "@/types/aac";

export const SettingsPanel = () => {
  const { view, activeProfile, voices, dispatch } = useAAC();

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
      <div className="rounded-3xl bg-slate-50 p-8 text-center">
        <p className="text-slate-500">Select a profile to change settings.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-500">Customise communication and display preferences</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Voice & Speech</h3>
          <div className="space-y-5">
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

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Display & Accessibility</h3>
          <div className="space-y-5">
            <Select
              label="Grid Size"
              value={String(activeProfile.preferredGridSize)}
              onChange={(e) => updateProfile({ preferredGridSize: parseInt(e.target.value) as UserProfile["preferredGridSize"] })}
              options={[
                { value: "2", label: "2 x 2" },
                { value: "3", label: "3 x 3" },
                { value: "4", label: "4 x 4" },
                { value: "5", label: "5 x 5" },
                { value: "6", label: "6 x 6" },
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

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Data</h3>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="secondary"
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
