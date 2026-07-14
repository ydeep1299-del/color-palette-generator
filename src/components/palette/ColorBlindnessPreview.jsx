import { useState } from "react";

const filters = {
  normal: null,
  protanopia: "0.567,0.433,0,0,0  0.558,0.442,0,0,0  0,0.242,0.758,0,0  0,0,0,1,0",
  deuteranopia: "0.625,0.375,0,0,0  0.7,0.3,0,0,0  0,0.3,0.7,0,0  0,0,0,1,0",
  tritanopia: "0.95,0.05,0,0,0  0,0.433,0.567,0,0  0,0.475,0.525,0,0  0,0,0,1,0",
};

const labels = {
  normal: "Typical vision",
  protanopia: "Protanopia",
  deuteranopia: "Deuteranopia",
  tritanopia: "Tritanopia",
};

export default function ColorBlindnessPreview({ colors }) {
  const [mode, setMode] = useState("normal");

  return (
    <div>
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          {Object.entries(filters).map(
            ([key, matrix]) =>
              matrix && (
                <filter id={`cb-${key}`} key={key}>
                  <feColorMatrix type="matrix" values={matrix} />
                </filter>
              )
          )}
        </defs>
      </svg>

      <div className="mb-4 flex flex-wrap gap-2">
        {Object.keys(filters).map((key) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              mode === key ? "bg-violet text-white" : "bg-ink/5 dark:bg-paper/10 hover:bg-violet/10"
            }`}
          >
            {labels[key]}
          </button>
        ))}
      </div>

      <div
        className="flex h-20 overflow-hidden rounded-xl"
        style={{ filter: mode === "normal" ? "none" : `url(#cb-${mode})` }}
      >
        {colors.map((c, i) => (
          <div key={i} style={{ backgroundColor: c }} className="flex-1" />
        ))}
      </div>
    </div>
  );
}
