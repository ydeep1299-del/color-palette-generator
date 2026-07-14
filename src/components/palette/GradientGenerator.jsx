import { useState } from "react";
import { FiRefreshCw, FiCopy, FiCheck } from "react-icons/fi";
import { randomColor } from "../../utils/colorUtils.js";
import { useClipboard } from "../../hooks/useClipboard.js";

const angles = [90, 135, 180, 45, 0];

export default function GradientGenerator() {
  const [colors, setColors] = useState([randomColor(), randomColor()]);
  const [angle, setAngle] = useState(135);
  const { copy, copiedValue } = useClipboard();

  const css = `background: linear-gradient(${angle}deg, ${colors.join(", ")});`;

  return (
    <div>
      <div
        className="h-32 rounded-xl transition-all"
        style={{ background: `linear-gradient(${angle}deg, ${colors[0]}, ${colors[1]})` }}
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setColors([randomColor(), randomColor()])}
          className="inline-flex items-center gap-2 rounded-lg bg-ink/5 dark:bg-paper/10 px-3 py-2 text-xs font-medium hover:bg-violet/10"
        >
          <FiRefreshCw /> Shuffle
        </button>
        <select
          value={angle}
          onChange={(e) => setAngle(Number(e.target.value))}
          className="rounded-lg bg-ink/5 dark:bg-paper/10 px-3 py-2 text-xs"
        >
          {angles.map((a) => (
            <option key={a} value={a}>
              {a}°
            </option>
          ))}
        </select>
        <button
          onClick={() => copy(css)}
          className="ml-auto inline-flex items-center gap-2 rounded-lg bg-ink/5 dark:bg-paper/10 px-3 py-2 font-mono-data text-xs hover:bg-violet/10"
        >
          {copiedValue === css ? <FiCheck /> : <FiCopy />} {css}
        </button>
      </div>
    </div>
  );
}
