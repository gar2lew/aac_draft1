import { useState, useCallback } from "react";
import { useAAC } from "@/context/AACContext";
import { categories } from "@/data/categories";
import { cn } from "@/utils/cn";
import { Search, X, ChevronDown, ChevronUp } from "lucide-react";
import { useViewportSize } from "@/hooks/useViewportSize";
import type { AACCategory, CategoryId } from "@/types/aac";

const PRIMARY_IDS: CategoryId[] = [
  "actions", "food", "drink", "feelings", "people",
  "places", "questions", "social", "describe",
];

const SECONDARY_IDS: CategoryId[] = [
  "pronouns", "school", "home", "medical",
  "work", "emergency", "custom",
];

function isLightColor(color: string): boolean {
  const hex = color.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 160;
}

const categoryEmojiMap: Record<string, string> = {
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

function getCategoryEmoji(categoryId: string): string {
  return categoryEmojiMap[categoryId] || "📁";
}

export const CategoryTabs = () => {
  const { currentCategory, searchQuery, dispatch } = useAAC();
  const { isMobile, isSmallPhone, isTablet } = useViewportSize();
  const [showMore, setShowMore] = useState(false);

  const primaryCategories = categories.filter((c) =>
    PRIMARY_IDS.includes(c.id)
  );
  const secondaryCategories = categories.filter((c) =>
    SECONDARY_IDS.includes(c.id)
  );

  const isSecondarySelected =
    !searchQuery &&
    secondaryCategories.some((c) => c.id === currentCategory);

  const effectiveShowMore = showMore || isSecondarySelected;
  const isAllActive = !currentCategory || !!searchQuery;

  const handleCategoryClick = useCallback(
    (categoryId: CategoryId) => {
      dispatch({ type: "SET_CATEGORY", payload: categoryId });
    },
    [dispatch]
  );

  const getCols = () => {
    if (isSmallPhone) return "grid-cols-4";
    if (isMobile) return "grid-cols-4";
    if (isTablet) return "grid-cols-6";
    return "grid-cols-8";
  };

  const renderCategoryTile = (cat: AACCategory, isActive: boolean) => {
    const light = isLightColor(cat.color);

    return (
      <button
        key={cat.id}
        role="tab"
        aria-selected={isActive}
        onClick={() => handleCategoryClick(cat.id)}
        className={cn(
          "flex flex-col items-center justify-center gap-0.5 rounded-2xl font-bold min-h-[56px] p-1.5 sm:p-2 transition-all duration-150 active:scale-95",
          light ? "text-gray-900" : "text-white",
          isActive
            ? "ring-[3px] ring-white/90 ring-offset-2 ring-offset-transparent scale-105 shadow-xl z-10"
            : "shadow-sm hover:brightness-90"
        )}
        style={{ backgroundColor: cat.color }}
      >
        <span className="text-lg sm:text-xl leading-none" aria-hidden="true">
          {getCategoryEmoji(cat.id)}
        </span>
        <span
          className={cn(
            "text-[11px] sm:text-xs leading-tight text-center",
            isSmallPhone && "text-[10px]"
          )}
        >
          {cat.name}
        </span>
      </button>
    );
  };

  const moreText = effectiveShowMore ? "Less" : "More";
  const MoreIcon = effectiveShowMore ? ChevronUp : ChevronDown;

  return (
    <div className="space-y-2 sm:space-y-2.5">
      {/* Search input */}
      <div className="relative">
        <Search
          className={cn(
            "absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400",
            isMobile ? "h-4 w-4" : "h-5 w-5"
          )}
          aria-hidden="true"
        />
        <input
          type="search"
          placeholder={isSmallPhone ? "Search..." : "Search words..."}
          value={searchQuery}
          onChange={(e) =>
            dispatch({ type: "SET_SEARCH", payload: e.target.value })
          }
          className={cn(
            "w-full rounded-xl border border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20",
            isMobile
              ? "pl-8 pr-8 py-2.5 text-base"
              : "pl-10 pr-10 py-2.5 text-base"
          )}
          aria-label="Search vocabulary"
        />
        {searchQuery && (
          <button
            onClick={() =>
              dispatch({ type: "SET_SEARCH", payload: "" })
            }
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Primary category grid */}
      <div
        className={cn("grid gap-2 sm:gap-2.5", getCols())}
        role="tablist"
        aria-label="Vocabulary categories"
      >
        {/* All button */}
        <button
          role="tab"
          aria-selected={isAllActive}
          onClick={() => dispatch({ type: "SET_CATEGORY", payload: "" })}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 rounded-2xl font-bold min-h-[56px] p-1.5 sm:p-2 transition-all duration-150 active:scale-95",
            "bg-slate-600 text-white",
            isAllActive
              ? "ring-[3px] ring-white/90 ring-offset-2 ring-offset-transparent scale-105 shadow-xl z-10"
              : "shadow-sm hover:bg-slate-500"
          )}
        >
          <span className="text-lg sm:text-xl leading-none" aria-hidden="true">
            🗂️
          </span>
          <span
            className={cn(
              "text-[11px] sm:text-xs leading-tight text-center",
              isSmallPhone && "text-[10px]"
            )}
          >
            All
          </span>
        </button>

        {/* Primary categories */}
        {primaryCategories.map((cat) =>
          renderCategoryTile(
            cat,
            currentCategory === cat.id && !searchQuery
          )
        )}

        {/* More/Less toggle */}
        <button
          onClick={() => setShowMore((prev) => !prev)}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 rounded-2xl font-bold min-h-[56px] p-1.5 sm:p-2 transition-all duration-150 active:scale-95",
            "bg-slate-200 text-slate-600 hover:bg-slate-300 shadow-sm",
            effectiveShowMore && "bg-slate-300"
          )}
          aria-expanded={effectiveShowMore}
          aria-label={`${moreText} categories`}
        >
          <MoreIcon className="h-5 w-5 sm:h-6 sm:w-6" />
          <span
            className={cn(
              "text-[11px] sm:text-xs leading-tight text-center",
              isSmallPhone && "text-[10px]"
            )}
          >
            {moreText}
          </span>
        </button>
      </div>

      {/* Secondary category grid (collapsible) */}
      {effectiveShowMore && (
        <div
          className={cn("grid gap-2 sm:gap-2.5", getCols())}
          role="tablist"
          aria-label="More categories"
        >
          {secondaryCategories.map((cat) =>
            renderCategoryTile(
              cat,
              currentCategory === cat.id && !searchQuery
            )
          )}
        </div>
      )}
    </div>
  );
};
