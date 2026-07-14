import { useState } from "react";
import { Reorder, useDragControls } from "framer-motion";
import { FiCopy, FiCheck, FiLock, FiUnlock, FiHeart, FiMoreVertical } from "react-icons/fi";
import { toRgbString, toHslString, readableTextColor } from "../../utils/colorUtils.js";
import { useClipboard } from "../../hooks/useClipboard.js";

export default function ColorCard({ color, index, locked, favorited, onToggleLock, onToggleFavorite, onChangeColor }) {
  const { copy, copiedValue } = useClipboard();
  const [showPicker, setShowPicker] = useState(false);
  const dragControls = useDragControls();
  const textColor = readableTextColor(color);

  const rows = [
    { label: "HEX", value: color.toUpperCase() },
    { label: "RGB", value: toRgbString(color) },
    { label: "HSL", value: toHslString(color) },
  ];

  return (
    <Reorder.Item
      value={color}
      dragListener={false}
      dragControls={dragControls}
      className="group relative flex h-72 flex-col justify-end overflow-hidden rounded-2xl shadow-lg sm:h-96"
      style={{ backgroundColor: color, color: textColor }}
      whileDrag={{ scale: 1.03, zIndex: 10 }}
    >
      <button
        onPointerDown={(e) => dragControls.start(e)}
        className="absolute right-3 top-3 cursor-grab rounded-lg p-1.5 opacity-0 transition-opacity group-hover:opacity-70 active:cursor-grabbing"
        style={{ color: textColor }}
        aria-label="Drag to reorder"
      >
        <FiMoreVertical />
      </button>

      <div className="absolute left-3 top-3 flex gap-2">
        <button
          onClick={() => onToggleLock(index)}
          aria-label={locked ? "Unlock color" : "Lock color"}
          aria-pressed={locked}
          className="rounded-lg bg-black/10 p-2 backdrop-blur-sm transition-transform hover:scale-110"
          style={{ color: textColor }}
        >
          {locked ? <FiLock size={15} /> : <FiUnlock size={15} />}
        </button>
        <button
          onClick={() => onToggleFavorite(index)}
          aria-label={favorited ? "Remove favorite" : "Add favorite"}
          aria-pressed={favorited}
          className="rounded-lg bg-black/10 p-2 backdrop-blur-sm transition-transform hover:scale-110"
          style={{ color: favorited ? "#fb7185" : textColor }}
        >
          <FiHeart size={15} fill={favorited ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="space-y-2 p-4">
        {rows.map((row) => (
          <button
            key={row.label}
            onClick={() => copy(row.value)}
            className="flex w-full items-center justify-between rounded-lg bg-black/10 px-3 py-2 font-mono-data text-xs backdrop-blur-sm transition-colors hover:bg-black/20 sm:text-sm"
            style={{ color: textColor }}
          >
            <span className="opacity-70">{row.label}</span>
            <span className="flex items-center gap-2">
              {row.value}
              {copiedValue === row.value ? <FiCheck /> : <FiCopy className="opacity-60" />}
            </span>
          </button>
        ))}

        <button
          onClick={() => setShowPicker((s) => !s)}
          className="w-full rounded-lg border border-current/20 px-3 py-1.5 text-xs opacity-80 transition-opacity hover:opacity-100"
          style={{ color: textColor }}
        >
          {showPicker ? "Done editing" : "Edit color"}
        </button>
        {showPicker && (
          <input
            type="color"
            value={color}
            onChange={(e) => onChangeColor(index, e.target.value)}
            className="h-9 w-full cursor-pointer rounded-lg border-0 bg-transparent"
            aria-label="Pick custom color"
          />
        )}
      </div>
    </Reorder.Item>
  );
}
