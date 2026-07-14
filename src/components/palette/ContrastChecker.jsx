import { useState } from "react";
import { contrastRatio, contrastLabel, isValidColor } from "../../utils/colorUtils.js";

const levelStyles = {
  pass: "text-teal",
  warn: "text-amber",
  fail: "text-coral",
};

export default function ContrastChecker({ initialFg = "#0b0e14", initialBg = "#f7f5f2" }) {
  const [fg, setFg] = useState(initialFg);
  const [bg, setBg] = useState(initialBg);
  const ratio = contrastRatio(fg, bg);
  const { label, level } = contrastLabel(ratio);
  const valid = isValidColor(fg) && isValidColor(bg);

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="space-y-3">
        {[
          { label: "Text color", value: fg, set: setFg },
          { label: "Background color", value: bg, set: setBg },
        ].map((row) => (
          <label key={row.label} className="flex items-center gap-3 text-sm">
            <input
              type="color"
              value={isValidColor(row.value) ? row.value : "#000000"}
              onChange={(e) => row.set(e.target.value)}
              className="h-9 w-9 cursor-pointer rounded-lg border-0"
            />
            <input
              value={row.value}
              onChange={(e) => row.set(e.target.value)}
              className="flex-1 rounded-lg bg-ink/5 dark:bg-paper/10 px-3 py-2 font-mono-data text-xs"
            />
            <span className="w-28 shrink-0 opacity-60">{row.label}</span>
          </label>
        ))}
        {valid && (
          <p className={`text-sm font-medium ${levelStyles[level]}`}>
            Contrast ratio {ratio.toFixed(2)}:1 — {label}
          </p>
        )}
      </div>
      <div
        className="flex items-center justify-center rounded-xl p-6 text-center"
        style={{ backgroundColor: valid ? bg : "#eee", color: valid ? fg : "#999" }}
      >
        <p className="font-display text-lg font-semibold">The quick brown fox jumps over the lazy dog.</p>
      </div>
    </div>
  );
}
