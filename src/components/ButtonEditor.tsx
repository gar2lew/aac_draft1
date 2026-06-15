import { useAAC } from "@/context/AACContext";
import { categories } from "@/data/categories";
import { cn } from "@/utils/cn";
import { generateId } from "@/utils/id";
import { Modal } from "./ui/Modal";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";
import { Button } from "./ui/Button";
import { useState, useEffect, useRef } from "react";
import type { AACButtonData, CategoryId } from "@/types/aac";

const emojiOptions = [
  "👤", "🫵", "🙋", "🙏", "❗", "✋", "🚶", "➡️", "👀", "👂", "🗣️", "🎁", "🫴", "🔨", "🆘", "🎮", "💼", "🍽️", "🥤", "😴",
  "🌅", "🛑", "▶️", "📂", "📁", "🔄", "⬇️", "🎯", "👍", "❤️", "👎", "🧠", "💭", "🤲", "✅", "🚫", "🍎", "🍌", "🍞", "🍚",
  "🍝", "🍕", "🍗", "🐟", "🥚", "🧀", "🥪", "🍪", "🍰", "🍦", "🥣", "🍇", "🥗", "🥕", "🥔", "🍜", "💧", "🥛", "🧃", "🍊",
  "🍵", "☕", "🍫", "🏠", "🏫", "🏢", "🏥", "🌳", "🛒", "🚻", "🛁", "🛏️", "🍳", "🛋️", "🚗", "🚌", "🌤️", "⬆️", "⬇️", "📍",
  "👩", "👨", "👫", "👧", "👦", "👨‍👩‍👧", "🧑‍🤝‍🧑", "👩‍🏫", "👨‍⚕️", "👩‍⚕️", "🗣️", "🤗", "🧍", "👶", "🧒", "🧑", "😊", "😢", "😠", "😨",
  "😫", "🤢", "😋", "🥵", "🥶", "🤩", "😐", "😟", "😲", "🤪", "😌", "😤", "😳", "🥰", "🤕", "🐘", "🐜", "🔴", "🔵", "🟢",
  "🟡", "⚫", "⚪", "➕", "➖", "🟰", "🔀", "⚡", "🐌", "🔊", "🤫", "✨", "💧", "🌵", "🪨", "🧸", "❓", "🗺️", "🕐", "🛠️",
  "🔢", "🤷", "👋", "😔", "🤚", "✅", "❌", "⏸️", "✋", "⭐", "😕", "📚", "🖊️", "✏️", "📄", "✂️", "🧴", "💻", "🪑", "🎒",
  "🍱", "🏃", "📝", "📖", "✍️", "🎨", "🔬", "➗", "🎵", "⚽", "📺", "📱", "💡", "🚪", "🪟", "🧸", "🐶", "🐕", "🐈", "👟",
  "👕", "🪥", "🤝", "📧", "📞", "☕", "🍽️", "📋", "⏰", "🧑‍💼", "👔", "🏁", "🛠️", "💊", "📅", "🧠", "💪", "🦵", "🖐️", "🦶",
  "🫃", "👄", "👁️", "👃", "🦷", "🌡️", "🩹", "🦽", "🚑", "😰", "⚠️", "🩸", "💉", "🔥", "🚨",
];

const colorOptions = [
  "#8b5cf6", "#3b82f6", "#06b6d4", "#10b981", "#84cc16", "#f59e0b", "#f97316", "#ef4444",
  "#ec4899", "#d946ef", "#6366f1", "#14b8a6", "#0ea5e9", "#64748b", "#78716c", "#dc2626",
];

const emptyButton = (): AACButtonData => ({
  id: generateId("button"),
  label: "",
  speak: "",
  category: "custom",
  symbolType: "emoji",
  symbolValue: "⭐",
  color: "#78716c",
  priority: 50,
  isCustom: true,
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

export const ButtonEditor = () => {
  const { editor, dispatch } = useAAC();
  const [button, setButton] = useState<AACButtonData>(emptyButton());
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editor.isOpen && editor.button) {
      setButton({ ...editor.button });
      setImagePreview(editor.button.imageUrl || null);
    } else if (editor.isOpen) {
      setButton(emptyButton());
      setImagePreview(null);
    }
  }, [editor.isOpen, editor.button]);

  const handleSave = () => {
    if (!button.label.trim() || !button.speak.trim()) return;
    dispatch({ type: "SAVE_BUTTON", payload: { ...button, updatedAt: Date.now() } });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setImagePreview(dataUrl);
      setButton((b) => ({ ...b, symbolType: "image", imageUrl: dataUrl }));
    };
    reader.readAsDataURL(file);
  };

  const categoryOptions = categories.map((c) => ({ value: c.id, label: c.name }));

  return (
    <Modal
      isOpen={editor.isOpen}
      onClose={() => dispatch({ type: "CLOSE_EDITOR" })}
      title={editor.mode === "create" ? "Create AAC Button" : "Edit AAC Button"}
      size="md"
      footer={
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={() => dispatch({ type: "CLOSE_EDITOR" })}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave} disabled={!button.label.trim() || !button.speak.trim()}>
            Save Button
          </Button>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <Input
            label="Button Label"
            value={button.label}
            onChange={(e) => setButton({ ...button, label: e.target.value })}
            placeholder="e.g. Drink"
          />
          <Input
            label="Spoken Phrase"
            value={button.speak}
            onChange={(e) => setButton({ ...button, speak: e.target.value })}
            placeholder="e.g. I would like a drink"
          />
        </div>

        <Select
          label="Category"
          value={button.category}
          onChange={(e) => setButton({ ...button, category: e.target.value as CategoryId })}
          options={categoryOptions}
        />

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Symbol</label>
          <div className="mb-3 flex flex-wrap gap-2">
            {emojiOptions.slice(0, 32).map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => setButton({ ...button, symbolType: "emoji", symbolValue: emoji })}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-all",
                  button.symbolValue === emoji ? "bg-blue-600 text-white ring-2 ring-blue-300" : "bg-slate-100 hover:bg-slate-200"
                )}
                aria-label={`Select emoji ${emoji}`}
              >
                {emoji}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
              Upload Image
            </Button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            {imagePreview && (
              <img src={imagePreview} alt="Preview" className="h-12 w-12 rounded-lg object-contain bg-slate-100" />
            )}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Button Colour</label>
          <div className="flex flex-wrap gap-2">
            {colorOptions.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setButton({ ...button, color })}
                className={cn(
                  "h-10 w-10 rounded-full border-2 transition-all",
                  button.color === color ? "border-slate-900 scale-110" : "border-transparent"
                )}
                style={{ backgroundColor: color }}
                aria-label={`Select colour ${color}`}
              />
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm font-medium text-slate-500">Preview</p>
          <div
            className="mt-2 inline-flex min-w-[8rem] flex-col items-center justify-center gap-2 rounded-2xl p-4 text-center font-semibold"
            style={{ backgroundColor: button.color, color: isLight(button.color) ? "#1e293b" : "#ffffff" }}
          >
            {button.symbolType === "image" && imagePreview ? (
              <img src={imagePreview} alt="" className="h-12 w-12 object-contain" />
            ) : (
              <span className="text-4xl">{button.symbolValue}</span>
            )}
            <span>{button.label || "Label"}</span>
          </div>
        </div>
      </div>
    </Modal>
  );
};

function isLight(color: string): boolean {
  const hex = color.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 160;
}
