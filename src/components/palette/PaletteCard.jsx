import { useState } from "react";
import { FiCopy, FiTrash2, FiEdit2, FiCheck, FiX } from "react-icons/fi";
import { motion } from "framer-motion";
import { useClipboard } from "../../hooks/useClipboard.js";

export default function PaletteCard({ palette, onRename, onDelete }) {
  const { copy, copiedValue } = useClipboard();
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(palette.name);

  function submitRename() {
    if (draftName.trim() && draftName !== palette.name) onRename(palette.id, draftName.trim());
    setEditing(false);
  }

  return (
    <motion.div layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-4">
      <div className="mb-3 flex overflow-hidden rounded-xl h-20">
        {palette.colors.map((c, i) => (
          <button
            key={i}
            style={{ backgroundColor: c }}
            className="flex-1 transition-transform hover:flex-[1.4]"
            onClick={() => copy(c)}
            aria-label={`Copy ${c}`}
            title={c}
          />
        ))}
      </div>

      <div className="flex items-center justify-between gap-2">
        {editing ? (
          <div className="flex flex-1 items-center gap-1">
            <input
              autoFocus
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitRename()}
              className="w-full rounded-lg border border-current/20 bg-transparent px-2 py-1 text-sm"
            />
            <button onClick={submitRename} aria-label="Confirm rename" className="p-1.5 text-teal">
              <FiCheck />
            </button>
            <button onClick={() => setEditing(false)} aria-label="Cancel rename" className="p-1.5 opacity-60">
              <FiX />
            </button>
          </div>
        ) : (
          <div className="min-w-0">
            <p className="truncate font-medium">{palette.name}</p>
            <p className="text-xs opacity-50">{new Date(palette.createdAt).toLocaleDateString()}</p>
          </div>
        )}

        {!editing && (
          <div className="flex shrink-0 gap-1">
            <button
              onClick={() => copy(palette.colors.join(", "))}
              aria-label="Copy all colors"
              className="rounded-lg p-2 hover:bg-ink/10 dark:hover:bg-paper/10"
              title="Copy palette"
            >
              {copiedValue === palette.colors.join(", ") ? <FiCheck className="text-teal" /> : <FiCopy />}
            </button>
            <button
              onClick={() => setEditing(true)}
              aria-label="Rename palette"
              className="rounded-lg p-2 hover:bg-ink/10 dark:hover:bg-paper/10"
            >
              <FiEdit2 />
            </button>
            <button
              onClick={() => onDelete(palette.id)}
              aria-label="Delete palette"
              className="rounded-lg p-2 text-coral hover:bg-coral/10"
            >
              <FiTrash2 />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
