import { useState } from "react";
import { harmony } from "../../utils/colorUtils.js";
import { useClipboard } from "../../hooks/useClipboard.js";

const types = [
  { key: "complementary", label: "Complementary" },
  { key: "analogous", label: "Analogous" },
  { key: "triadic", label: "Triadic" },
  { key: "monochromatic", label: "Monochromatic" },
];

export default function HarmonyPanel({ baseColor }) {
  const [active, setActive] = useState("complementary");
  const { copy, copiedValue } = useClipboard();
  const colors = harmony(baseColor, active);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              active === t.key ? "bg-violet text-white" : "bg-ink/5 dark:bg-paper/10 hover:bg-violet/10"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="flex h-24 overflow-hidden rounded-xl">
        {colors.map((c, i) => (
          <button
            key={i}
            style={{ backgroundColor: c }}
            className="relative flex-1 transition-transform hover:flex-[1.3]"
            onClick={() => copy(c)}
          >
            <span className="absolute bottom-1 left-1 rounded bg-black/30 px-1.5 py-0.5 font-mono-data text-[10px] text-white">
              {copiedValue === c ? "Copied" : c}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
