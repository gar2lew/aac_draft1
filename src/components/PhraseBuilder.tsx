import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { useViewportSize } from "@/hooks/useViewportSize";

export const PhraseBuilder = () => {
  const { phrase, activeProfile, dispatch } = useAAC();
  const { isMobile } = useViewportSize();

  const moveWord = (index: number, direction: -1 | 1) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= phrase.length) return;
    dispatch({ type: "REORDER_PHRASE", payload: { from: index, to: newIndex } });
  };

  const removeWord = (id: string) => {
    dispatch({ type: "REMOVE_FROM_PHRASE", payload: id });
  };

  if (phrase.length === 0) return null;

  return (
    <div className={cn(
      "rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl",
      isMobile ? "p-2" : "p-3"
    )}>
      <h3 className={cn(
        "mb-2 font-semibold uppercase tracking-wide text-slate-500",
        isMobile ? "text-xs" : "text-sm"
      )}>
        Phrase Builder
      </h3>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {phrase.map((word, index) => (
          <div
            key={word.id}
            className={cn(
              "flex items-center gap-0.5 rounded-lg bg-blue-50 shadow-sm sm:gap-1 sm:rounded-xl",
              isMobile ? "px-2 py-1" : "px-3 py-1.5",
              activeProfile?.theme === "high-contrast" && "bg-zinc-800 text-white"
            )}
          >
            <span className={cn(
              "font-medium text-slate-900",
              isMobile ? "text-sm" : "text-base"
            )}>
              {word.label}
            </span>
            <div className="flex items-center">
              <button
                onClick={() => moveWord(index, -1)}
                disabled={index === 0}
                aria-label={`Move ${word.label} left`}
                className={cn(
                  "rounded p-0.5 text-slate-500 hover:bg-blue-100 hover:text-blue-600 disabled:opacity-30 sm:p-1",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                )}
              >
                <ArrowLeft className={cn(isMobile ? "h-3 w-3" : "h-3.5 w-3.5")} />
              </button>
              <button
                onClick={() => moveWord(index, 1)}
                disabled={index === phrase.length - 1}
                aria-label={`Move ${word.label} right`}
                className={cn(
                  "rounded p-0.5 text-slate-500 hover:bg-blue-100 hover:text-blue-600 disabled:opacity-30 sm:p-1",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                )}
              >
                <ArrowRight className={cn(isMobile ? "h-3 w-3" : "h-3.5 w-3.5")} />
              </button>
              <button
                onClick={() => removeWord(word.id)}
                aria-label={`Remove ${word.label}`}
                className={cn(
                  "rounded p-0.5 text-red-500 hover:bg-red-50 hover:text-red-600 sm:p-1",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                )}
              >
                <X className={cn(isMobile ? "h-3 w-3" : "h-3.5 w-3.5")} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
