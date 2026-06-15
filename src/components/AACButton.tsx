import { cn } from "@/utils/cn";
import type { AACButtonData, UserProfile } from "@/types/aac";
import { Star } from "lucide-react";

interface AACButtonProps {
  button: AACButtonData;
  profile: UserProfile | null;
  isFavourite?: boolean;
  onPress: (button: AACButtonData) => void;
  onLongPress?: (button: AACButtonData) => void;
  className?: string;
}

const textSizeMap = {
  "extra-large": "text-2xl md:text-3xl",
  large: "text-xl md:text-2xl",
  medium: "text-base md:text-lg",
  small: "text-sm md:text-base",
};

const symbolSizeMap = {
  "extra-large": "text-5xl md:text-6xl",
  large: "text-4xl md:text-5xl",
  medium: "text-3xl md:text-4xl",
  small: "text-2xl md:text-3xl",
};

export const AACButtonTile = ({ button, profile, isFavourite, onPress, onLongPress, className }: AACButtonProps) => {
  const handlePointerDown = () => {
    // Immediate press for AAC responsiveness
    onPress(button);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onLongPress?.(button);
  };

  const reducedMotion = profile?.reducedMotion;
  const textSize = textSizeMap[profile?.textSize || "large"];
  const symbolSize = symbolSizeMap[profile?.textSize || "large"];

  return (
    <button
      type="button"
      onPointerDown={handlePointerDown}
      onContextMenu={handleContextMenu}
      className={cn(
        "group relative flex h-full w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-2xl border-2 p-2 text-center shadow-sm transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50 active:scale-[0.96]",
        !reducedMotion && "hover:shadow-md hover:brightness-105",
        className
      )}
      style={{
        backgroundColor: button.color,
        borderColor: "rgba(0,0,0,0.08)",
        color: isLightColor(button.color) ? "#1e293b" : "#ffffff",
      }}
      aria-label={`${button.label}. Speaks: ${button.speak}`}
    >
      {isFavourite && (
        <span className="absolute right-1.5 top-1.5 rounded-full bg-white/90 p-0.5 text-amber-500 shadow-sm" aria-hidden="true">
          <Star className="h-3 w-3 fill-current" />
        </span>
      )}
      {button.symbolType === "image" && button.imageUrl ? (
        <img
          src={button.imageUrl}
          alt=""
          className="h-1/2 w-1/2 object-contain"
          loading="lazy"
        />
      ) : (
        <span className={cn("leading-none", symbolSize)} aria-hidden="true">
          {button.symbolValue}
        </span>
      )}
      <span className={cn("line-clamp-2 font-semibold leading-tight", textSize)}>{button.label}</span>
    </button>
  );
};

function isLightColor(color: string): boolean {
  const hex = color.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 160;
}
