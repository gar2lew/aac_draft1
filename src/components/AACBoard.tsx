import { useAAC } from "@/context/AACContext";
import { AACButtonTile } from "./AACButton";
import { cn } from "@/utils/cn";
import { useCallback } from "react";
import type { AACButtonData } from "@/types/aac";

const gridCols: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
};

export const AACBoard = () => {
  const {
    filteredButtons,
    activeProfile,
    dispatch,
    speak,
  } = useAAC();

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
      <div className="flex h-96 items-center justify-center rounded-3xl bg-slate-50 p-8 text-center">
        <p className="text-lg text-slate-500">Please select or create a profile to start communicating.</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid aspect-square max-h-[70vh] w-full gap-2 rounded-3xl bg-white p-3 shadow-sm",
        gridCols[gridSize]
      )}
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
