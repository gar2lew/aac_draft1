import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import { VolumeX, Trash2, Play } from "lucide-react";
import { Button } from "./ui/Button";
import { useViewportSize } from "@/hooks/useViewportSize";

export const MessageBar = () => {
  const { phrase, speak, stopSpeaking, isSpeaking, activeProfile, dispatch } = useAAC();
  const { isMobile, isSmallPhone } = useViewportSize();

  const messageText = phrase.map((w) => w.speak).join(" ");

  const handleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else if (messageText) {
      speak(messageText);
    }
  };

  // Text size based on profile preference and device
  const getMessageTextSize = () => {
    const size = activeProfile?.textSize || "large";
    if (isMobile) {
      return size === "extra-large" ? "text-lg" : size === "large" ? "text-base" : "text-sm";
    }
    return size === "extra-large" 
      ? "text-xl md:text-2xl" 
      : size === "large" 
      ? "text-lg md:text-xl" 
      : "text-base md:text-lg";
  };

  return (
    <div
      className={cn(
        "flex items-stretch gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm sm:gap-2 sm:rounded-2xl sm:p-2",
        activeProfile?.theme === "high-contrast" && "border-black bg-black text-white"
      )}
      role="region"
      aria-label="Message bar"
    >
      <div
        className={cn(
          "flex min-h-[2.75rem] flex-1 items-center overflow-x-auto rounded-lg bg-slate-50 px-2 py-1.5 sm:min-h-[3rem] sm:rounded-xl sm:px-3 sm:py-2",
          activeProfile?.theme === "high-contrast" && "bg-zinc-900 text-white"
        )}
        aria-live="polite"
        aria-atomic="true"
      >
        {phrase.length === 0 ? (
          <span className={cn(
            "text-slate-400 italic",
            isMobile ? "text-sm" : "text-base"
          )}>
            {isSmallPhone ? "Tap buttons..." : "Tap buttons to build a message..."}
          </span>
        ) : (
          <div className={cn(
            "flex items-center gap-1.5 whitespace-nowrap sm:gap-2",
            getMessageTextSize()
          )}>
            {phrase.map((word, index) => (
              <span
                key={word.id}
                className={cn(
                  "inline-flex items-center rounded-md bg-white px-2 py-1 shadow-sm sm:rounded-lg sm:px-3 sm:py-1.5",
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
        size={isMobile ? "md" : "lg"}
        onClick={handleSpeak}
        aria-label={isSpeaking ? "Stop speaking" : "Speak message"}
        className={cn(
          "shrink-0 touch-target-aac",
          isMobile ? "px-3" : "px-4"
        )}
      >
        {isSpeaking ? <VolumeX className="h-5 w-5 sm:h-6 sm:w-6" /> : <Play className="h-5 w-5 sm:h-6 sm:w-6" />}
        <span className="hidden sm:inline">{isSpeaking ? "Stop" : "Speak"}</span>
      </Button>
      
      <Button
        variant="secondary"
        size={isMobile ? "md" : "lg"}
        onClick={() => dispatch({ type: "CLEAR_PHRASE" })}
        aria-label="Clear message"
        className={cn(
          "shrink-0 touch-target-aac",
          isMobile ? "px-3" : "px-4"
        )}
      >
        <Trash2 className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className="hidden sm:inline">Clear</span>
      </Button>
    </div>
  );
};
