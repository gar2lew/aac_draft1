import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "./ui/Button";

export const PhraseBuilder = () => {
  const { phrase, activeProfile, dispatch } = useAAC();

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
    <div className={cn("rounded-2xl border border-slate-200 bg-white p-3 shadow-sm")}>
      <h3 className="mb-2 text-sm font-semibold text-slate-500 uppercase tracking-wide">Phrase Builder</h3>
      <div className="flex flex-wrap gap-2">
        {phrase.map((word, index) => (
          <div
            key={word.id}
            className={cn(
              "flex items-center gap-1 rounded-xl bg-blue-50 px-3 py-2 shadow-sm",
              activeProfile?.theme === "high-contrast" && "bg-zinc-800 text-white"
            )}
          >
            <span className="font-medium text-slate-900">{word.label}</span>
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => moveWord(index, -1)}
                disabled={index === 0}
                aria-label={`Move ${word.label} left`}
                className="h-7 w-7 p-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => moveWord(index, 1)}
                disabled={index === phrase.length - 1}
                aria-label={`Move ${word.label} right`}
                className="h-7 w-7 p-0"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeWord(word.id)}
                aria-label={`Remove ${word.label}`}
                className="h-7 w-7 p-0 text-red-500 hover:text-red-600"
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
