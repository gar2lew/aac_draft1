import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { VolumeX, Trash2, Play } from "lucide-react";
import { Button } from "./ui/Button";

const textSizeMap = {
  "extra-large": "text-2xl md:text-3xl",
  large: "text-xl md:text-2xl",
  medium: "text-lg md:text-xl",
  small: "text-base md:text-lg",
};

export const MessageBar = () => {
  const { phrase, speak, stopSpeaking, isSpeaking, activeProfile, dispatch } = useAAC();

  const messageText = phrase.map((w) => w.speak).join(" ");

  const handleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else if (messageText) {
      speak(messageText);
    }
  };

  return (
    <div
      className={cn(
        "flex items-stretch gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm",
        activeProfile?.theme === "high-contrast" && "border-black bg-black text-white"
      )}
      role="region"
      aria-label="Message bar"
    >
      <div
        className={cn(
          "flex min-h-[3.5rem] flex-1 items-center overflow-x-auto rounded-xl bg-slate-50 px-4 py-2",
          activeProfile?.theme === "high-contrast" && "bg-zinc-900 text-white"
        )}
        aria-live="polite"
        aria-atomic="true"
      >
        {phrase.length === 0 ? (
          <span className="text-slate-400 italic">Tap buttons to build a message...</span>
        ) : (
          <div className={cn("flex items-center gap-2 whitespace-nowrap", textSizeMap[activeProfile?.textSize || "large"])}>
            {phrase.map((word, index) => (
              <span
                key={word.id}
                className={cn(
                  "inline-flex items-center rounded-lg bg-white px-3 py-1.5 shadow-sm",
                  activeProfile?.theme === "high-contrast" && "bg-zinc-800"
                )}
              >
                {word.label}
                {index < phrase.length - 1 && <span className="sr-only">,</span>}
              </span>
            ))}
          </div>
        )}
      </div>
      <Button
        variant="primary"
        size="lg"
        onClick={handleSpeak}
        aria-label={isSpeaking ? "Stop speaking" : "Speak message"}
        className="shrink-0"
      >
        {isSpeaking ? <VolumeX className="h-6 w-6" /> : <Play className="h-6 w-6" />}
        <span className="hidden sm:inline">{isSpeaking ? "Stop" : "Speak"}</span>
      </Button>
      <Button
        variant="secondary"
        size="lg"
        onClick={() => dispatch({ type: "CLEAR_PHRASE" })}
        aria-label="Clear message"
        className="shrink-0"
      >
        <Trash2 className="h-6 w-6" />
        <span className="hidden sm:inline">Clear</span>
      </Button>
    </div>
  );
};
