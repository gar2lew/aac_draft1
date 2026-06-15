import type { AACCategory } from "@/types/aac";

export const categories: AACCategory[] = [
  {
    id: "pronouns",
    name: "Pronouns",
    color: "#8b5cf6",
    icon: "User",
    description: "I, you, me, mine",
  },
  {
    id: "actions",
    name: "Actions",
    color: "#3b82f6",
    icon: "Zap",
    description: "Verbs and doing words",
  },
  {
    id: "food",
    name: "Food",
    color: "#f59e0b",
    icon: "Apple",
    description: "Things to eat",
  },
  {
    id: "drink",
    name: "Drink",
    color: "#06b6d4",
    icon: "CupSoda",
    description: "Things to drink",
  },
  {
    id: "places",
    name: "Places",
    color: "#10b981",
    icon: "MapPin",
    description: "Locations and rooms",
  },
  {
    id: "people",
    name: "People",
    color: "#ec4899",
    icon: "Users",
    description: "Family, friends, helpers",
  },
  {
    id: "feelings",
    name: "Feelings",
    color: "#ef4444",
    icon: "Heart",
    description: "Emotions and sensations",
  },
  {
    id: "descriptors",
    name: "Describe",
    color: "#14b8a6",
    icon: "Palette",
    description: "Colors, sizes, qualities",
  },
  {
    id: "questions",
    name: "Questions",
    color: "#6366f1",
    icon: "HelpCircle",
    description: "Question words",
  },
  {
    id: "social",
    name: "Social",
    color: "#d946ef",
    icon: "MessageCircle",
    description: "Greetings and manners",
  },
  {
    id: "school",
    name: "School",
    color: "#f97316",
    icon: "GraduationCap",
    description: "Learning and classroom",
  },
  {
    id: "home",
    name: "Home",
    color: "#84cc16",
    icon: "Home",
    description: "Household items and rooms",
  },
  {
    id: "work",
    name: "Work",
    color: "#64748b",
    icon: "Briefcase",
    description: "Jobs and work activities",
  },
  {
    id: "medical",
    name: "Medical",
    color: "#0ea5e9",
    icon: "Stethoscope",
    description: "Health and body",
  },
  {
    id: "emergency",
    name: "Emergency",
    color: "#dc2626",
    icon: "Siren",
    description: "Urgent needs and safety",
  },
  {
    id: "custom",
    name: "My Buttons",
    color: "#78716c",
    icon: "Star",
    description: "Custom created buttons",
  },
];

export const categoryMap = new Map(categories.map((c) => [c.id, c]));

export const getCategoryById = (id: string): AACCategory | undefined =>
  categoryMap.get(id as AACCategory["id"]);
