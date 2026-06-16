import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { Modal } from "./ui/Modal";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";
import { Button } from "./ui/Button";
import { useState } from "react";
import type { UserProfile } from "@/types/aac";
import { User, Copy, Trash2, Plus, Upload, Download, Check } from "lucide-react";
import { exportToJSON, readJSONFile } from "@/utils/storage";
import { isValidExportData } from "@/utils/validators";
import { useViewportSize } from "@/hooks/useViewportSize";

export const ProfileManager = () => {
  const { view, settings, activeProfile, dispatch, exportProfile, importProfile } = useAAC();
  const { isMobile, isSmallPhone } = useViewportSize();
  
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
    // Reset input
    e.target.value = "";
  };

  if (view !== "profiles") return null;

  return (
    <div className={cn("space-y-4", isMobile ? "space-y-4" : "space-y-6")}>
      {/* Header */}
      <div className={cn(
        "flex items-start justify-between gap-3",
        isMobile && "flex-col"
      )}>
        <div>
          <h2 className={cn(
            "font-bold text-slate-900",
            isMobile ? "text-xl" : "text-2xl"
          )}>Profiles</h2>
          <p className="text-slate-500 text-sm sm:text-base">Manage AAC user profiles</p>
        </div>
        <div className={cn(
          "flex gap-2",
          isMobile && "w-full"
        )}>
          <label className={cn(isMobile && "flex-1")}>
            <input type="file" accept="application/json" className="hidden" onChange={handleImport} />
            <span className={cn(
              "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white font-medium text-slate-700 hover:bg-slate-50",
              isMobile ? "w-full px-3 py-2.5 text-sm" : "px-4 py-2.5 text-sm"
            )}>
              <Upload className="h-4 w-4" />
              {!isSmallPhone && "Import"}
            </span>
          </label>
          <Button 
            onClick={() => setIsCreateOpen(true)}
            size={isMobile ? "md" : "md"}
            className={cn(isMobile && "flex-1")}
          >
            <Plus className="h-4 w-4" />
            {!isSmallPhone && "New Profile"}
          </Button>
        </div>
      </div>

      {/* Profile Grid */}
      <div className={cn(
        "grid gap-3",
        isMobile ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3 sm:gap-4"
      )}>
        {settings.profiles.map((profile) => {
          const isActive = activeProfile?.id === profile.id;
          return (
            <div
              key={profile.id}
              className={cn(
                "rounded-xl border-2 bg-white shadow-sm transition-all sm:rounded-2xl",
                isMobile ? "p-3" : "p-4 sm:p-5",
                isActive 
                  ? "border-blue-600 ring-2 ring-blue-100" 
                  : "border-transparent hover:border-slate-200"
              )}
            >
              {/* Profile header */}
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className={cn(
                    "flex items-center justify-center rounded-full bg-blue-100 text-blue-600",
                    isMobile ? "h-10 w-10" : "h-12 w-12"
                  )}>
                    <User className={cn(isMobile ? "h-5 w-5" : "h-6 w-6")} />
                  </div>
                  <div>
                    <h3 className={cn(
                      "font-semibold text-slate-900",
                      isMobile ? "text-base" : "text-lg"
                    )}>{profile.name}</h3>
                    <p className="text-xs text-slate-500 sm:text-sm">
                      {profile.age ? `Age ${profile.age} • ` : ""}
                      {profile.communicationLevel}
                    </p>
                  </div>
                </div>
                {isActive && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
                    <Check className="h-4 w-4" />
                  </span>
                )}
              </div>
              
              {/* Profile details */}
              <div className={cn(
                "mb-3 grid grid-cols-2 gap-1.5 text-slate-600",
                isMobile ? "text-xs" : "text-sm sm:gap-2"
              )}>
                <div className="rounded-lg bg-slate-50 px-2 py-1.5 sm:px-3 sm:py-2">
                  Grid: {profile.preferredGridSize}×{profile.preferredGridSize}
                </div>
                <div className="rounded-lg bg-slate-50 px-2 py-1.5 sm:px-3 sm:py-2">
                  Theme: {profile.theme}
                </div>
              </div>
              
              {/* Action buttons */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                <Button
                  variant={isActive ? "primary" : "secondary"}
                  size="sm"
                  onClick={() => dispatch({ type: "SET_ACTIVE_PROFILE", payload: profile.id })}
                  className="flex-1"
                >
                  {isActive ? "Active" : "Activate"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => exportToJSON(exportProfile(profile.id), `${profile.name.replace(/\s+/g, "_")}_aac_profile.json`)}
                  aria-label={`Export ${profile.name}`}
                  className="touch-target-aac"
                >
                  <Download className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => dispatch({ type: "DUPLICATE_PROFILE", payload: profile.id })}
                  aria-label={`Duplicate ${profile.name}`}
                  className="touch-target-aac"
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-600 hover:text-red-700 touch-target-aac"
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
          );
        })}
      </div>

      {/* Create Profile Modal */}
      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create New Profile"
        size="sm"
        footer={
          <div className="flex justify-end gap-2 sm:gap-3">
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
              { value: "2", label: "2 × 2" },
              { value: "3", label: "3 × 3" },
              { value: "4", label: "4 × 4" },
              { value: "5", label: "5 × 5" },
              { value: "6", label: "6 × 6" },
            ]}
          />
        </div>
      </Modal>
    </div>
  );
};
