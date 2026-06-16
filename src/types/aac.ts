/**
 * AAC Application Type Definitions
 * Comprehensive type system for the AAC communication platform.
 */

export type GridSize = 2 | 3 | 4 | 5 | 6;

export type CategoryId =
  | ""
  | "people"
  | "food"
  | "drink"
  | "actions"
  | "places"
  | "questions"
  | "feelings"
  | "school"
  | "work"
  | "home"
  | "medical"
  | "emergency"
  | "pronouns"
  | "descriptors"
  | "social"
  | "custom";

export type SymbolType = "emoji" | "icon" | "image" | "letter";

export interface AACButtonData {
  id: string;
  label: string;
  speak: string;
  category: CategoryId;
  symbolType: SymbolType;
  symbolValue: string; // emoji name, lucide icon name, image data URL, or letter
  color: string;
  priority: number;
  imageUrl?: string; // uploaded image as data URL
  isCustom: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface AACCategory {
  id: CategoryId;
  name: string;
  color: string;
  icon: string;
  description: string;
}

export interface UserProfile {
  id: string;
  name: string;
  age?: number;
  communicationLevel: "emergent" | "beginner" | "intermediate" | "advanced";
  preferredGridSize: GridSize;
  theme: "light" | "high-contrast" | "soft";
  textSize: "small" | "medium" | "large" | "extra-large";
  reducedMotion: boolean;
  colorBlindMode: boolean;
  voiceUri?: string;
  voiceLocale: string;
  speechRate: number;
  speechPitch: number;
  speechVolume: number;
  autoSpeak: boolean;
  favouriteIds: string[];
  buttonOrder: Record<CategoryId, string[]>;
  customButtons: AACButtonData[];
  createdAt: number;
  updatedAt: number;
}

export interface PhraseWord {
  id: string;
  buttonId: string;
  label: string;
  speak: string;
}

export interface SessionStats {
  sessionStart: number;
  buttonPresses: number;
  uniqueButtonsUsed: Set<string>;
  categoryPresses: Record<string, number>;
}

export interface ButtonAnalytics {
  buttonId: string;
  label: string;
  category: CategoryId;
  presses: number;
  lastUsed: number;
}

export interface AppSettings {
  activeProfileId: string | null;
  profiles: UserProfile[];
  analytics: Record<string, ButtonAnalytics[]>; // keyed by profile id
  globalVoiceUri?: string;
}

export interface ExportData {
  version: string;
  exportedAt: string;
  profile: UserProfile;
  analytics: ButtonAnalytics[];
}

export type ToastType = "info" | "success" | "warning" | "error";

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

export type EditorMode = "create" | "edit";

export interface EditorState {
  isOpen: boolean;
  mode: EditorMode;
  button?: AACButtonData;
}
