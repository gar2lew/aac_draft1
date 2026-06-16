import { useAAC } from "@/context/AACContext";
import { cn } from "@/utils/cn";
import type { GridSize } from "@/types/aac";
import { useViewportSize } from "@/hooks/useViewportSize";

const gridSizes: GridSize[] = [2, 3, 4, 5, 6];

export const GridSizeSelector = () => {
  const { activeProfile, dispatch } = useAAC();
  const { isMobile, isSmallPhone } = useViewportSize();

  if (!activeProfile) return null;

  const handleChange = (size: GridSize) => {
    dispatch({
      type: "UPDATE_PROFILE",
      payload: { id: activeProfile.id, updates: { preferredGridSize: size } },
    });
  };

  return (
    <div 
      className={cn(
        "flex items-center gap-2",
        isMobile && "justify-center py-2"
      )} 
      role="group" 
      aria-label="Grid size selector"
    >
      <span className={cn(
        "font-medium text-slate-500",
        isSmallPhone ? "text-xs" : isMobile ? "text-sm" : "text-sm"
      )}>
        Grid:
      </span>
      <div className={cn(
        "flex",
        isSmallPhone ? "gap-0.5" : "gap-1"
      )}>
        {gridSizes.map((size) => (
          <button
            key={size}
            onClick={() => handleChange(size)}
            className={cn(
              "flex items-center justify-center font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              // Size based on device
              isSmallPhone 
                ? "h-8 w-8 rounded-md text-xs" 
                : isMobile 
                ? "h-9 w-9 rounded-lg text-sm"
                : "h-10 w-10 rounded-lg text-sm",
              // Active/inactive states
              activeProfile.preferredGridSize === size
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            )}
            aria-pressed={activeProfile.preferredGridSize === size}
            aria-label={`${size} by ${size} grid`}
          >
            {size}×{size}
          </button>
        ))}
      </div>
    </div>
  );
};
