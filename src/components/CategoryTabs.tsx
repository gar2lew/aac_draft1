import { useAAC } from "@/context/AACContext";
import { categories } from "@/data/categories";
import { cn } from "@/utils/cn";
import { Search } from "lucide-react";
import { Input } from "./ui/Input";

const tabTextSize = {
  "extra-large": "text-base md:text-lg",
  large: "text-sm md:text-base",
  medium: "text-sm",
  small: "text-xs",
};

export const CategoryTabs = () => {
  const { currentCategory, searchQuery, activeProfile, dispatch } = useAAC();

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <Input
          type="search"
          placeholder="Search words, categories, phrases..."
          value={searchQuery}
          onChange={(e) => dispatch({ type: "SET_SEARCH", payload: e.target.value })}
          className="pl-10"
          aria-label="Search vocabulary"
        />
      </div>
      <div
        className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin"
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
                "flex shrink-0 items-center gap-2 rounded-xl border-2 px-4 py-2.5 font-medium transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40",
                tabTextSize[activeProfile?.textSize || "large"],
                isActive
                  ? "border-blue-600 bg-blue-600 text-white shadow-md"
                  : "border-transparent bg-white text-slate-700 hover:bg-slate-50"
              )}
              style={isActive ? {} : { borderLeftColor: cat.color, borderLeftWidth: "4px" }}
            >
              <span aria-hidden="true">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
