import { useAAC } from "@/context/AACContext";
import { AACButtonTile } from "./AACButton";
import { cn } from "@/utils/cn";
import { useCallback } from "react";
import type { AACButtonData } from "@/types/aac";
import { useViewportSize } from "@/hooks/useViewportSize";

export const AACBoard = () => {
  const {
    filteredButtons,
    activeProfile,
    dispatch,
    speak,
  } = useAAC();

  const { isMobile, isTablet, height } = useViewportSize();

  const gridSize = activeProfile?.preferredGridSize || 4;
  const maxVisible = gridSize * gridSize;
  const visibleButtons = filteredButtons.slice(0, maxVisible);

  const handlePress = useCallback(
    (button: AACButtonData) => {
      dispatch({ type: "ADD_TO_PHRASE", payload: button });
      dispatch({ type: "RECORD_PRESS", payload: button });
      if (activeProfile?.autoSpeak) {
        speak(button.speak);
      }
    },
    [dispatch, speak, activeProfile?.autoSpeak]
  );

  const handleLongPress = useCallback(
    (button: AACButtonData) => {
      dispatch({ type: "OPEN_EDITOR", payload: { mode: "edit", button } });
    },
    [dispatch]
  );

  if (!activeProfile) {
    return (
      <div className="flex h-64 items-center justify-center rounded-3xl bg-slate-50 p-8 text-center">
        <p className="text-lg text-slate-500">Please select or create a profile to start communicating.</p>
      </div>
    );
  }

  // Calculate dynamic grid sizing based on viewport
  // For mobile: maximize screen usage
  // For tablet/desktop: maintain reasonable proportions
  const getGridStyles = () => {
    if (isMobile) {
      // On phones, use most of the available height
      const availableHeight = height - 280; // Account for header, message bar, categories, nav
      return {
        height: `${Math.max(availableHeight, 200)}px`,
        maxHeight: "65vh",
      };
    }
    if (isTablet) {
      return {
        height: "auto",
        maxHeight: "60vh",
        aspectRatio: "1 / 1",
      };
    }
    // Desktop
    return {
      height: "auto",
      maxHeight: "70vh",
      aspectRatio: "1 / 1",
    };
  };

  // Dynamic gap based on grid size and device
  const getGapClass = () => {
    if (isMobile) {
      return gridSize >= 5 ? "gap-1" : "gap-1.5";
    }
    if (isTablet) {
      return gridSize >= 5 ? "gap-1.5" : "gap-2";
    }
    return gridSize >= 5 ? "gap-2" : "gap-3";
  };

  // Dynamic padding based on device
  const getPaddingClass = () => {
    if (isMobile) return "p-1.5";
    if (isTablet) return "p-2";
    return "p-3";
  };

  return (
    <div
      className={cn(
        "grid w-full rounded-2xl bg-white shadow-sm md:rounded-3xl",
        getGapClass(),
        getPaddingClass()
      )}
      style={{
        gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
        ...getGridStyles(),
      }}
      role="region"
      aria-label="AAC communication board"
    >
      {visibleButtons.map((button) => (
        <AACButtonTile
          key={button.id}
          button={button}
          profile={activeProfile}
          isFavourite={activeProfile.favouriteIds.includes(button.id)}
          onPress={handlePress}
          onLongPress={handleLongPress}
          gridSize={gridSize}
        />
      ))}
      {visibleButtons.length === 0 && (
        <div className="col-span-full flex items-center justify-center text-center text-slate-400">
          <p>No buttons found. Try a different search or category.</p>
        </div>
      )}
    </div>
  );
};
