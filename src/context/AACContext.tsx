import { createContext, useContext, useReducer, useCallback, useMemo, useEffect, type ReactNode } from "react";
import type {
  AACButtonData,
  AppSettings,
  ButtonAnalytics,
  CategoryId,
  EditorState,
  ExportData,
  PhraseWord,
  UserProfile,
} from "@/types/aac";
import { starterVocabulary } from "@/data/vocabulary";
import { categories } from "@/data/categories";
import { defaultProfiles } from "@/data/profiles";
import { generateId } from "@/utils/id";
import { loadAnalytics, loadSettings, saveAnalytics, saveSettings } from "@/utils/storage";
import { useSpeech } from "@/hooks/useSpeech";

export type AppView = "board" | "editor" | "profiles" | "settings" | "analytics";

interface AppState {
  view: AppView;
  settings: AppSettings;
  currentCategory: CategoryId;
  phrase: PhraseWord[];
  searchQuery: string;
  editor: EditorState;
  analytics: Record<string, ButtonAnalytics[]>;
  sessionStart: number;
  toast: { id: string; message: string; type: "info" | "success" | "warning" | "error" } | null;
}

type ToastType = NonNullable<AppState["toast"]>["type"];

type Action =
  | { type: "HYDRATE"; payload: Partial<AppState> }
  | { type: "SET_VIEW"; payload: AppView }
  | { type: "SET_ACTIVE_PROFILE"; payload: string | null }
  | { type: "CREATE_PROFILE"; payload: Partial<UserProfile> }
  | { type: "UPDATE_PROFILE"; payload: { id: string; updates: Partial<UserProfile> } }
  | { type: "DELETE_PROFILE"; payload: string }
  | { type: "DUPLICATE_PROFILE"; payload: string }
    | { type: "ADD_TO_PHRASE"; payload: AACButtonData }
    | { type: "REMOVE_FROM_PHRASE"; payload: string }
    | { type: "REORDER_PHRASE"; payload: { from: number; to: number } }
    | { type: "CLEAR_PHRASE" }
    | { type: "SPEAK_PHRASE" }
  | { type: "SET_CATEGORY"; payload: CategoryId }
  | { type: "SET_SEARCH"; payload: string }
  | { type: "OPEN_EDITOR"; payload: { mode: "create" | "edit"; button?: AACButtonData } }
  | { type: "CLOSE_EDITOR" }
  | { type: "SAVE_BUTTON"; payload: AACButtonData }
  | { type: "DELETE_BUTTON"; payload: string }
  | { type: "TOGGLE_FAVOURITE"; payload: string }
  | { type: "RECORD_PRESS"; payload: AACButtonData }
  | { type: "IMPORT_PROFILE"; payload: { profile: UserProfile; analytics?: ButtonAnalytics[] } }
  | { type: "RESET_ANALYTICS"; payload?: string }
  | { type: "SHOW_TOAST"; payload: { message: string; type: ToastType } }
  | { type: "HIDE_TOAST" };

const initialSettings: AppSettings = {
  activeProfileId: null,
  profiles: [],
  analytics: {},
};

const initialState: AppState = {
  view: "board",
  settings: initialSettings,
  currentCategory: "pronouns",
  phrase: [],
  searchQuery: "",
  editor: { isOpen: false, mode: "create" },
  analytics: {},
  sessionStart: Date.now(),
  toast: null,
};

const buildDefaultSettings = (): AppSettings => {
  const profiles = defaultProfiles.map((p) => ({ ...p, id: generateId("profile") }));
  return {
    activeProfileId: profiles[0]?.id ?? null,
    profiles,
    analytics: {},
  };
};

const persistSettings = (settings: AppSettings) => saveSettings(settings);
const persistAnalytics = (analytics: Record<string, ButtonAnalytics[]>) => saveAnalytics(analytics);

const reducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case "HYDRATE":
      return { ...state, ...action.payload };

    case "SET_VIEW":
      return { ...state, view: action.payload };

    case "SET_ACTIVE_PROFILE": {
      const settings = { ...state.settings, activeProfileId: action.payload };
      persistSettings(settings);
      return { ...state, settings, currentCategory: "pronouns", phrase: [], searchQuery: "" };
    }

    case "CREATE_PROFILE": {
      const newProfile: UserProfile = {
        id: generateId("profile"),
        name: action.payload.name || "New Profile",
        age: action.payload.age,
        communicationLevel: action.payload.communicationLevel || "beginner",
        preferredGridSize: action.payload.preferredGridSize || 4,
        theme: action.payload.theme || "light",
        textSize: action.payload.textSize || "large",
        reducedMotion: action.payload.reducedMotion ?? false,
        colorBlindMode: action.payload.colorBlindMode ?? false,
        voiceLocale: action.payload.voiceLocale || "en-AU",
        speechRate: action.payload.speechRate ?? 1,
        speechPitch: action.payload.speechPitch ?? 1,
        speechVolume: action.payload.speechVolume ?? 1,
        autoSpeak: action.payload.autoSpeak ?? false,
        favouriteIds: [],
        buttonOrder: categories.reduce((acc, cat) => {
          acc[cat.id] = starterVocabulary
            .filter((b) => b.category === cat.id)
            .sort((a, b) => b.priority - a.priority)
            .map((b) => b.id);
          return acc;
        }, {} as UserProfile["buttonOrder"]),
        customButtons: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      const settings = { ...state.settings, profiles: [...state.settings.profiles, newProfile] };
      persistSettings(settings);
      return { ...state, settings };
    }

    case "UPDATE_PROFILE": {
      const profiles = state.settings.profiles.map((p) =>
        p.id === action.payload.id ? { ...p, ...action.payload.updates, updatedAt: Date.now() } : p
      );
      const settings = { ...state.settings, profiles };
      persistSettings(settings);
      return { ...state, settings };
    }

    case "DELETE_PROFILE": {
      const profiles = state.settings.profiles.filter((p) => p.id !== action.payload);
      const activeProfileId =
        state.settings.activeProfileId === action.payload ? profiles[0]?.id ?? null : state.settings.activeProfileId;
      const settings = { ...state.settings, profiles, activeProfileId };
      persistSettings(settings);
      return { ...state, settings };
    }

    case "DUPLICATE_PROFILE": {
      const source = state.settings.profiles.find((p) => p.id === action.payload);
      if (!source) return state;
      const copy: UserProfile = {
        ...source,
        id: generateId("profile"),
        name: `${source.name} (Copy)`,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      const settings = { ...state.settings, profiles: [...state.settings.profiles, copy] };
      persistSettings(settings);
      return { ...state, settings };
    }

    case "ADD_TO_PHRASE": {
      const word: PhraseWord = {
        id: generateId("word"),
        buttonId: action.payload.id,
        label: action.payload.label,
        speak: action.payload.speak,
      };
      return { ...state, phrase: [...state.phrase, word] };
    }

    case "REMOVE_FROM_PHRASE": {
      return { ...state, phrase: state.phrase.filter((w) => w.id !== action.payload) };
    }

    case "REORDER_PHRASE": {
      const { from, to } = action.payload;
      if (to < 0 || to >= state.phrase.length) return state;
      const newPhrase = [...state.phrase];
      const [moved] = newPhrase.splice(from, 1);
      newPhrase.splice(to, 0, moved);
      return { ...state, phrase: newPhrase };
    }

    case "CLEAR_PHRASE":
      return { ...state, phrase: [] };

    case "SPEAK_PHRASE":
      return state;

    case "SET_CATEGORY":
      return { ...state, currentCategory: action.payload, searchQuery: "" };

    case "SET_SEARCH":
      return { ...state, searchQuery: action.payload };

    case "OPEN_EDITOR":
      return { ...state, editor: { isOpen: true, mode: action.payload.mode, button: action.payload.button } };

    case "CLOSE_EDITOR":
      return { ...state, editor: { isOpen: false, mode: "create" } };

    case "SAVE_BUTTON": {
      const button = action.payload;
      const activeProfile = state.settings.profiles.find((p) => p.id === state.settings.activeProfileId);
      if (!activeProfile) return state;

      const customButtons = activeProfile.customButtons.some((b) => b.id === button.id)
        ? activeProfile.customButtons.map((b) => (b.id === button.id ? button : b))
        : [...activeProfile.customButtons, button];

      const order = activeProfile.buttonOrder[button.category] || [];
      const buttonOrder = {
        ...activeProfile.buttonOrder,
        [button.category]: order.includes(button.id) ? order : [button.id, ...order],
      };

      const updatedProfile = { ...activeProfile, customButtons, buttonOrder, updatedAt: Date.now() };
      const profiles = state.settings.profiles.map((p) => (p.id === updatedProfile.id ? updatedProfile : p));
      const settings = { ...state.settings, profiles };
      persistSettings(settings);
      return { ...state, settings, editor: { isOpen: false, mode: "create" } };
    }

    case "DELETE_BUTTON": {
      const activeProfile = state.settings.profiles.find((p) => p.id === state.settings.activeProfileId);
      if (!activeProfile) return state;
      const customButtons = activeProfile.customButtons.filter((b) => b.id !== action.payload);
      const buttonOrder: UserProfile["buttonOrder"] = { ...activeProfile.buttonOrder };
      Object.keys(buttonOrder).forEach((cat) => {
        buttonOrder[cat as keyof typeof buttonOrder] = buttonOrder[cat as keyof typeof buttonOrder].filter(
          (id) => id !== action.payload
        );
      });
      const favouriteIds = activeProfile.favouriteIds.filter((id) => id !== action.payload);
      const updatedProfile = { ...activeProfile, customButtons, buttonOrder, favouriteIds, updatedAt: Date.now() };
      const profiles = state.settings.profiles.map((p) => (p.id === updatedProfile.id ? updatedProfile : p));
      const settings = { ...state.settings, profiles };
      persistSettings(settings);
      return { ...state, settings };
    }

    case "TOGGLE_FAVOURITE": {
      const activeProfile = state.settings.profiles.find((p) => p.id === state.settings.activeProfileId);
      if (!activeProfile) return state;
      const favouriteIds = activeProfile.favouriteIds.includes(action.payload)
        ? activeProfile.favouriteIds.filter((id) => id !== action.payload)
        : [...activeProfile.favouriteIds, action.payload];
      const updatedProfile = { ...activeProfile, favouriteIds, updatedAt: Date.now() };
      const profiles = state.settings.profiles.map((p) => (p.id === updatedProfile.id ? updatedProfile : p));
      const settings = { ...state.settings, profiles };
      persistSettings(settings);
      return { ...state, settings };
    }

    case "RECORD_PRESS": {
      const profileId = state.settings.activeProfileId;
      if (!profileId) return state;
      const button = action.payload;
      const analytics = { ...state.analytics };
      const list = [...(analytics[profileId] || [])];
      const existing = list.find((a) => a.buttonId === button.id);
      if (existing) {
        existing.presses += 1;
        existing.lastUsed = Date.now();
      } else {
        list.push({
          buttonId: button.id,
          label: button.label,
          category: button.category,
          presses: 1,
          lastUsed: Date.now(),
        });
      }
      analytics[profileId] = list;
      persistAnalytics(analytics);
      return { ...state, analytics };
    }

    case "IMPORT_PROFILE": {
      const profile = { ...action.payload.profile, id: generateId("profile") };
      const settings = { ...state.settings, profiles: [...state.settings.profiles, profile] };
      const analytics = action.payload.analytics
        ? { ...state.analytics, [profile.id]: action.payload.analytics }
        : state.analytics;
      persistSettings(settings);
      persistAnalytics(analytics);
      return { ...state, settings, analytics };
    }

    case "RESET_ANALYTICS": {
      if (action.payload) {
        const analytics = { ...state.analytics };
        delete analytics[action.payload];
        persistAnalytics(analytics);
        return { ...state, analytics };
      }
      persistAnalytics({});
      return { ...state, analytics: {} };
    }

    case "SHOW_TOAST":
      return { ...state, toast: { id: generateId("toast"), ...action.payload } };

    case "HIDE_TOAST":
      return { ...state, toast: null };

    default:
      return state;
  }
};

interface AACContextValue extends AppState {
  activeProfile: UserProfile | null;
  allButtons: AACButtonData[];
  filteredButtons: AACButtonData[];
  dispatch: React.Dispatch<Action>;
  speak: (text: string) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
  voices: { name: string; lang: string; uri: string; default: boolean }[];
  exportProfile: (profileId: string) => ExportData;
  importProfile: (data: ExportData) => void;
  getAnalyticsForProfile: (profileId: string) => ButtonAnalytics[];
}

const AACContext = createContext<AACContextValue | null>(null);

export const AACProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const settings = loadSettings();
    const analytics = loadAnalytics();
    if (!settings || settings.profiles.length === 0) {
      const defaultSettings = buildDefaultSettings();
      saveSettings(defaultSettings);
      dispatch({ type: "HYDRATE", payload: { settings: defaultSettings, analytics } });
    } else {
      dispatch({ type: "HYDRATE", payload: { settings, analytics } });
    }
  }, []);

  const activeProfile = useMemo(
    () => state.settings.profiles.find((p) => p.id === state.settings.activeProfileId) || null,
    [state.settings]
  );

  const activeProfileVoiceUri = activeProfile?.voiceUri;

  const speech = useSpeech({
    rate: activeProfile?.speechRate,
    pitch: activeProfile?.speechPitch,
    volume: activeProfile?.speechVolume,
    voiceUri: activeProfileVoiceUri,
  });

  const allButtons = useMemo(() => {
    if (!activeProfile) return [];
    const custom = activeProfile.customButtons || [];
    const starter = starterVocabulary.filter((b) => !custom.some((c) => c.label.toLowerCase() === b.label.toLowerCase()));
    return [...starter, ...custom];
  }, [activeProfile]);

  const filteredButtons = useMemo(() => {
    const query = state.searchQuery.trim().toLowerCase();
    let buttons = allButtons;

    if (query) {
      buttons = allButtons.filter(
        (b) =>
          b.label.toLowerCase().includes(query) ||
          b.speak.toLowerCase().includes(query) ||
          b.category.toLowerCase().includes(query) ||
          b.symbolValue.toLowerCase().includes(query)
      );
    } else if (state.currentCategory) {
      buttons = allButtons.filter((b) => b.category === state.currentCategory);
    }

    // Sort by profile button order, then priority, then label
    const order = activeProfile?.buttonOrder[state.currentCategory] || [];
    return buttons.sort((a, b) => {
      const indexA = order.indexOf(a.id);
      const indexB = order.indexOf(b.id);
      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return b.priority - a.priority || a.label.localeCompare(b.label);
    });
  }, [allButtons, state.searchQuery, state.currentCategory, activeProfile?.buttonOrder]);

  const speak = useCallback(
    (text: string) => {
      speech.speak(text);
      if (activeProfile?.autoSpeak) {
        // auto speak handled at button level
      }
    },
    [speech, activeProfile?.autoSpeak]
  );

  useEffect(() => {
    if (state.phrase.length > 0 && activeProfile?.autoSpeak) {
      const text = state.phrase[state.phrase.length - 1].speak;
      speech.speak(text);
    }
  }, [state.phrase, activeProfile?.autoSpeak, speech]);

  const exportProfile = useCallback(
    (profileId: string): ExportData => {
      const profile = state.settings.profiles.find((p) => p.id === profileId);
      if (!profile) throw new Error("Profile not found");
      return {
        version: "1.0.0",
        exportedAt: new Date().toISOString(),
        profile,
        analytics: state.analytics[profileId] || [],
      };
    },
    [state.settings.profiles, state.analytics]
  );

  const importProfile = useCallback((data: ExportData) => {
    dispatch({ type: "IMPORT_PROFILE", payload: { profile: data.profile, analytics: data.analytics } });
  }, []);

  const getAnalyticsForProfile = useCallback(
    (profileId: string) => state.analytics[profileId] || [],
    [state.analytics]
  );

  const value: AACContextValue = {
    ...state,
    activeProfile,
    allButtons,
    filteredButtons,
    dispatch,
    speak,
    stopSpeaking: speech.stop,
    isSpeaking: speech.isSpeaking,
    voices: speech.voices,
    exportProfile,
    importProfile,
    getAnalyticsForProfile,
  };

  return <AACContext.Provider value={value}>{children}</AACContext.Provider>;
};

export const useAAC = () => {
  const context = useContext(AACContext);
  if (!context) throw new Error("useAAC must be used within AACProvider");
  return context;
};
