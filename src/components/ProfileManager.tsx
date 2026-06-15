import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { Modal } from "./ui/Modal";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";
import { Button } from "./ui/Button";
import { useState } from "react";
import type { UserProfile } from "@/types/aac";
import { User, Copy, Trash2, Plus, Upload, Download } from "lucide-react";
import { exportToJSON, readJSONFile } from "@/utils/storage";
import { isValidExportData } from "@/utils/validators";

export const ProfileManager = () => {
  const { view, settings, activeProfile, dispatch, exportProfile, importProfile } = useAAC();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newProfile, setNewProfile] = useState<Partial<UserProfile>>({
    name: "",
    communicationLevel: "beginner",
    preferredGridSize: 4,
    theme: "light",
    textSize: "large",
    voiceLocale: "en-AU",
  });

  const handleCreate = () => {
    if (!newProfile.name?.trim()) return;
    dispatch({ type: "CREATE_PROFILE", payload: newProfile });
    setIsCreateOpen(false);
    setNewProfile({
      name: "",
      communicationLevel: "beginner",
      preferredGridSize: 4,
      theme: "light",
      textSize: "large",
      voiceLocale: "en-AU",
    });
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await readJSONFile(file);
      if (!isValidExportData(data)) {
        alert("Invalid profile file.");
        return;
      }
      importProfile(data);
      dispatch({
        type: "SHOW_TOAST",
        payload: { message: "Profile imported successfully", type: "success" },
      });
    } catch {
      alert("Failed to import profile.");
    }
  };

  if (view !== "profiles") return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Profiles</h2>
          <p className="text-slate-500">Manage AAC user profiles</p>
        </div>
        <div className="flex gap-2">
          <label>
            <input type="file" accept="application/json" className="hidden" onChange={handleImport} />
            <span className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Upload className="h-4 w-4" /> Import
            </span>
          </label>
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4" /> New Profile
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {settings.profiles.map((profile) => (
          <div
            key={profile.id}
            className={cn(
              "rounded-2xl border-2 bg-white p-5 shadow-sm transition-all",
              activeProfile?.id === profile.id ? "border-blue-600" : "border-transparent hover:border-slate-200"
            )}
          >
            <div className="mb-3 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{profile.name}</h3>
                  <p className="text-sm text-slate-500">
                    {profile.age ? `Age ${profile.age} • ` : ""}
                    {profile.communicationLevel}
                  </p>
                </div>
              </div>
            </div>
            <div className="mb-4 grid grid-cols-2 gap-2 text-sm text-slate-600">
              <div className="rounded-lg bg-slate-50 px-3 py-2">Grid: {profile.preferredGridSize}x{profile.preferredGridSize}</div>
              <div className="rounded-lg bg-slate-50 px-3 py-2">Theme: {profile.theme}</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={activeProfile?.id === profile.id ? "primary" : "secondary"}
                size="sm"
                onClick={() => dispatch({ type: "SET_ACTIVE_PROFILE", payload: profile.id })}
              >
                {activeProfile?.id === profile.id ? "Active" : "Activate"}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => exportToJSON(exportProfile(profile.id), `${profile.name.replace(/\s+/g, "_")}_aac_profile.json`)}
                aria-label={`Export ${profile.name}`}
              >
                <Download className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => dispatch({ type: "DUPLICATE_PROFILE", payload: profile.id })}
                aria-label={`Duplicate ${profile.name}`}
              >
                <Copy className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-red-600 hover:text-red-700"
                onClick={() => {
                  if (confirm(`Delete profile "${profile.name}"?`)) {
                    dispatch({ type: "DELETE_PROFILE", payload: profile.id });
                  }
                }}
                aria-label={`Delete ${profile.name}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create New Profile"
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={!newProfile.name?.trim()}>
              Create
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input
            label="Name"
            value={newProfile.name || ""}
            onChange={(e) => setNewProfile({ ...newProfile, name: e.target.value })}
            placeholder="e.g. Alex"
          />
          <Input
            label="Age (optional)"
            type="number"
            value={newProfile.age ?? ""}
            onChange={(e) => setNewProfile({ ...newProfile, age: e.target.value ? parseInt(e.target.value) : undefined })}
          />
          <Select
            label="Communication Level"
            value={newProfile.communicationLevel}
            onChange={(e) => setNewProfile({ ...newProfile, communicationLevel: e.target.value as UserProfile["communicationLevel"] })}
            options={[
              { value: "emergent", label: "Emergent" },
              { value: "beginner", label: "Beginner" },
              { value: "intermediate", label: "Intermediate" },
              { value: "advanced", label: "Advanced" },
            ]}
          />
          <Select
            label="Default Grid Size"
            value={String(newProfile.preferredGridSize)}
            onChange={(e) => setNewProfile({ ...newProfile, preferredGridSize: parseInt(e.target.value) as UserProfile["preferredGridSize"] })}
            options={[
              { value: "2", label: "2 x 2" },
              { value: "3", label: "3 x 3" },
              { value: "4", label: "4 x 4" },
              { value: "5", label: "5 x 5" },
              { value: "6", label: "6 x 6" },
            ]}
          />
        </div>
      </Modal>
    </div>
  );
};
