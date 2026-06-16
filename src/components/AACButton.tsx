import { cn } from "@/utils/cn";
import type { AACButtonData, UserProfile, GridSize } from "@/types/aac";
import { Star } from "lucide-react";
import { useViewportSize } from "@/hooks/useViewportSize";

interface AACButtonProps {
  button: AACButtonData;
  profile: UserProfile | null;
  isFavourite?: boolean;
  onPress: (button: AACButtonData) => void;
  onLongPress?: (button: AACButtonData) => void;
  gridSize?: GridSize;
  className?: string;
}

// Text sizes that scale based on grid size and device
const getTextSize = (
  textSizePref: UserProfile["textSize"],
  gridSize: GridSize,
  isMobile: boolean
): string => {
  // For larger grids, use smaller text to fit
  const gridFactor = gridSize >= 5 ? "small" : gridSize >= 4 ? "medium" : "large";
  
  if (isMobile) {
    // Mobile-optimized sizes
    if (gridSize >= 5) return "text-xs";
    if (gridSize >= 4) return "text-sm";
    if (gridSize >= 3) return "text-base";
    return "text-lg";
  }
  
  // Tablet/Desktop sizes based on preference
  const sizeMap: Record<string, Record<string, string>> = {
    "extra-large": {
      small: "text-base md:text-lg",
      medium: "text-lg md:text-xl",
      large: "text-xl md:text-2xl",
    },
    large: {
      small: "text-sm md:text-base",
      medium: "text-base md:text-lg",
      large: "text-lg md:text-xl",
    },
    medium: {
      small: "text-xs md:text-sm",
      medium: "text-sm md:text-base",
      large: "text-base md:text-lg",
    },
    small: {
      small: "text-xs",
      medium: "text-xs md:text-sm",
      large: "text-sm md:text-base",
    },
  };
  
  return sizeMap[textSizePref]?.[gridFactor] || "text-base";
};

const getSymbolSize = (gridSize: GridSize, isMobile: boolean): string => {
  if (isMobile) {
    if (gridSize >= 5) return "text-xl";
    if (gridSize >= 4) return "text-2xl";
    if (gridSize >= 3) return "text-3xl";
    return "text-4xl";
  }
  
  if (gridSize >= 5) return "text-2xl md:text-3xl";
  if (gridSize >= 4) return "text-3xl md:text-4xl";
  if (gridSize >= 3) return "text-4xl md:text-5xl";
  return "text-5xl md:text-6xl";
};

export const AACButtonTile = ({
  button,
  profile,
  isFavourite,
  onPress,
  onLongPress,
  gridSize = 4,
  className,
}: AACButtonProps) => {
  const { isMobile } = useViewportSize();
  
  const handlePointerDown = () => {
    onPress(button);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onLongPress?.(button);
  };

  const reducedMotion = profile?.reducedMotion;
  const textSize = getTextSize(profile?.textSize || "large", gridSize, isMobile);
  const symbolSize = getSymbolSize(gridSize, isMobile);

  // Dynamic border radius based on grid size
  const borderRadius = gridSize >= 5 ? "rounded-lg" : gridSize >= 4 ? "rounded-xl" : "rounded-2xl";
  
  // Dynamic padding based on grid and device
  const padding = isMobile
    ? gridSize >= 5 ? "p-1" : "p-1.5"
    : gridSize >= 5 ? "p-1.5" : "p-2";

  return (
    <button
      type="button"
      onPointerDown={handlePointerDown}
      onContextMenu={handleContextMenu}
      className={cn(
        "group relative flex h-full w-full flex-col items-center justify-center gap-0.5 overflow-hidden border-2 text-center shadow-sm transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50",
        borderRadius,
        padding,
        !reducedMotion && "active:scale-[0.96] hover:shadow-md hover:brightness-105",
        // Ensure minimum touch target size
        "min-h-[44px] min-w-[44px]",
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
        <span 
          className={cn(
            "absolute right-0.5 top-0.5 rounded-full bg-white/90 text-amber-500 shadow-sm",
            gridSize >= 5 ? "p-0.5" : "p-1"
          )} 
          aria-hidden="true"
        >
          <Star className={cn(gridSize >= 5 ? "h-2 w-2" : "h-3 w-3", "fill-current")} />
        </span>
      )}
      
      {/* Symbol/Image */}
      {button.symbolType === "image" && button.imageUrl ? (
        <img
          src={button.imageUrl}
          alt=""
          className={cn(
            "object-contain",
            gridSize >= 5 ? "h-1/3 w-1/3" : "h-2/5 w-2/5"
          )}
          loading="lazy"
        />
      ) : (
        <span 
          className={cn("leading-none select-none", symbolSize)} 
          aria-hidden="true"
        >
          {button.symbolValue}
        </span>
      )}
      
      {/* Label */}
      <span 
        className={cn(
          "line-clamp-2 w-full font-semibold leading-tight",
          textSize
        )}
      >
        {button.label}
      </span>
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
