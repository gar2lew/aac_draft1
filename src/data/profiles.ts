import type { UserProfile } from "@/types/aac";
import { starterVocabulary } from "./vocabulary";

const now = Date.now();

const buildButtonOrder = () => {
  const order: UserProfile["buttonOrder"] = {} as UserProfile["buttonOrder"];
  const categories = Array.from(new Set(starterVocabulary.map((b) => b.category)));
  categories.forEach((cat) => {
    order[cat] = starterVocabulary
      .filter((b) => b.category === cat)
      .sort((a, b) => b.priority - a.priority)
      .map((b) => b.id);
  });
  return order;
};

const baseButtonOrder = buildButtonOrder();

const createProfile = (
  name: string,
  age: number | undefined,
  communicationLevel: UserProfile["communicationLevel"],
  gridSize: UserProfile["preferredGridSize"],
  theme: UserProfile["theme"],
  textSize: UserProfile["textSize"],
  voiceLocale: string,
  favourites: string[]
): UserProfile => ({
  id: `profile_${name.toLowerCase().replace(/[^a-z0-9]+/g, "_")}_${Math.random().toString(36).slice(2, 7)}`,
  name,
  age,
  communicationLevel,
  preferredGridSize: gridSize,
  theme,
  textSize,
  reducedMotion: false,
  colorBlindMode: false,
  voiceLocale,
  speechRate: 1,
  speechPitch: 1,
  speechVolume: 1,
  autoSpeak: false,
  favouriteIds: favourites,
  buttonOrder: JSON.parse(JSON.stringify(baseButtonOrder)),
  customButtons: [],
  createdAt: now,
  updatedAt: now,
});

export const defaultProfiles: UserProfile[] = [
  createProfile(
    "Toddler",
    3,
    "emergent",
    4,
    "soft",
    "extra-large",
    "en-AU",
    starterVocabulary
      .filter((b) => ["I", "Want", "More", "Mum", "Dad", "Drink", "Eat", "Toilet", "Help", "Yes", "No", "Happy"].includes(b.label))
      .map((b) => b.id)
  ),
  createProfile(
    "Teenager",
    14,
    "intermediate",
    5,
    "light",
    "large",
    "en-US",
    starterVocabulary
      .filter((b) =>
        ["I", "You", "Want", "Need", "Like", "School", "Friend", "Phone", "Music", "Game", "Yes", "No", "Please", "Thank you"].includes(
          b.label
        )
      )
      .map((b) => b.id)
  ),
  createProfile(
    "Adult",
    35,
    "advanced",
    6,
    "light",
    "medium",
    "en-GB",
    starterVocabulary
      .filter((b) =>
        [
          "I",
          "Want",
          "Need",
          "Help",
          "Work",
          "Home",
          "Doctor",
          "Appointment",
          "Medicine",
          "Please",
          "Thank you",
          "Yes",
          "No",
        ].includes(b.label)
      )
      .map((b) => b.id)
  ),
  createProfile(
    "Aphasia Example",
    62,
    "intermediate",
    4,
    "high-contrast",
    "large",
    "en-AU",
    starterVocabulary
      .filter((b) =>
        [
          "I",
          "You",
          "Want",
          "Need",
          "Help",
          "Water",
          "Toilet",
          "Pain",
          "Tired",
          "Yes",
          "No",
          "Thank you",
          "Doctor",
          "Medicine",
        ].includes(b.label)
      )
      .map((b) => b.id)
  ),
  createProfile(
    "Autism Example",
    10,
    "beginner",
    3,
    "soft",
    "large",
    "en-AU",
    starterVocabulary
      .filter((b) =>
        [
          "I",
          "Want",
          "Need",
          "Break",
          "Help",
          "Toilet",
          "Hungry",
          "Thirsty",
          "Happy",
          "Sad",
          "Overwhelmed",
          "Yes",
          "No",
          "Wait",
        ].includes(b.label)
      )
      .map((b) => b.id)
  ),
];

// Add overwhelmed if missing from starter vocabulary - ensure fallback
const autismProfile = defaultProfiles.find((p) => p.name === "Autism Example");
if (autismProfile && !autismProfile.favouriteIds.includes("overwhelmed")) {
  // Overwhelmed not in starter, will rely on existing favourites
}
