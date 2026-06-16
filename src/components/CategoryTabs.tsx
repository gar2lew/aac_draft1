import { useAAC } from "@/context/AACContext";
import { categories } from "@/data/categories";
import { cn } from "@/utils/cn";
import { Search, X } from "lucide-react";
import { useViewportSize } from "@/hooks/useViewportSize";

export const CategoryTabs = () => {
  const { currentCategory, searchQuery, activeProfile, dispatch } = useAAC();
  const { isMobile, isSmallPhone } = useViewportSize();

  // Responsive text size for tabs
  const getTabTextSize = () => {
    const size = activeProfile?.textSize || "large";
    if (isSmallPhone) return "text-xs";
    if (isMobile) return size === "extra-large" ? "text-sm" : "text-xs";
    return size === "extra-large" ? "text-base" : size === "large" ? "text-sm" : "text-xs";
  };

  // Responsive padding for tabs
  const getTabPadding = () => {
    if (isSmallPhone) return "px-2 py-1.5";
    if (isMobile) return "px-2.5 py-2";
    return "px-3 py-2 md:px-4 md:py-2.5";
  };

  return (
    <div className="space-y-2 sm:space-y-3">
      {/* Search input */}
      <div className="relative">
        <Search 
          className={cn(
            "absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 sm:left-3",
            isMobile ? "h-4 w-4" : "h-5 w-5"
          )} 
          aria-hidden="true" 
        />
        <input
          type="search"
          placeholder={isSmallPhone ? "Search..." : "Search words, categories..."}
          value={searchQuery}
          onChange={(e) => dispatch({ type: "SET_SEARCH", payload: e.target.value })}
          className={cn(
            "w-full rounded-lg border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20 sm:rounded-xl",
            isMobile ? "pl-8 pr-8 py-2 text-sm" : "pl-10 pr-10 py-2.5 md:py-3 text-base"
          )}
          aria-label="Search vocabulary"
        />
        {searchQuery && (
          <button
            onClick={() => dispatch({ type: "SET_SEARCH", payload: "" })}
            className={cn(
              "absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 sm:right-3",
            )}
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      
      {/* Category tabs - horizontal scroll */}
      <div
        className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide sm:gap-2 sm:pb-2"
        role="tablist"
        aria-label="Vocabulary categories"
      >
        {categories.map((cat) => {
          const isActive = currentCategory === cat.id && !searchQuery;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => dispatch({ type: "SET_CATEGORY", payload: cat.id })}
              className={cn(
                "flex shrink-0 items-center gap-1 rounded-lg border-2 font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:gap-1.5 sm:rounded-xl",
                getTabTextSize(),
                getTabPadding(),
                isActive
                  ? "border-blue-600 bg-blue-600 text-white shadow-md"
                  : "border-transparent bg-white text-slate-700 hover:bg-slate-50 shadow-sm"
              )}
              style={isActive ? {} : { borderLeftColor: cat.color, borderLeftWidth: "3px" }}
            >
              <span className={cn(
                "hidden sm:inline",
                isMobile && "text-xs"
              )} aria-hidden="true">
                {getCategoryEmoji(cat.id)}
              </span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Map category IDs to representative emojis for visual identification
function getCategoryEmoji(categoryId: string): string {
  const emojiMap: Record<string, string> = {
    pronouns: "👤",
    actions: "⚡",
    food: "🍎",
    drink: "💧",
    places: "📍",
    people: "👨‍👩‍👧",
    feelings: "❤️",
    descriptors: "🎨",
    questions: "❓",
    social: "👋",
    school: "📚",
    home: "🏠",
    work: "💼",
    medical: "🏥",
    emergency: "🚨",
    custom: "⭐",
  };
  return emojiMap[categoryId] || "📁";
}
