import type { AACButtonData, UserProfile, ExportData } from "@/types/aac";

export const isValidButton = (value: unknown): value is AACButtonData => {
  if (!value || typeof value !== "object") return false;
  const b = value as Partial<AACButtonData>;
  return (
    typeof b.id === "string" &&
    typeof b.label === "string" &&
    b.label.length > 0 &&
    typeof b.speak === "string" &&
    typeof b.category === "string" &&
    typeof b.symbolType === "string" &&
    typeof b.symbolValue === "string" &&
    typeof b.color === "string" &&
    typeof b.priority === "number"
  );
};

export const isValidProfile = (value: unknown): value is UserProfile => {
  if (!value || typeof value !== "object") return false;
  const p = value as Partial<UserProfile>;
  return (
    typeof p.id === "string" &&
    typeof p.name === "string" &&
    p.name.length > 0 &&
    typeof p.communicationLevel === "string" &&
    typeof p.preferredGridSize === "number" &&
    typeof p.theme === "string" &&
    typeof p.textSize === "string" &&
    Array.isArray(p.favouriteIds) &&
    typeof p.buttonOrder === "object" &&
    Array.isArray(p.customButtons)
  );
};

export const isValidExportData = (value: unknown): value is ExportData => {
  if (!value || typeof value !== "object") return false;
  const d = value as Partial<ExportData>;
  return (
    typeof d.version === "string" &&
    typeof d.exportedAt === "string" &&
    isValidProfile(d.profile) &&
    Array.isArray(d.analytics)
  );
};
