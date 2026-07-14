import { useMemo, useState } from "react";
import { FiCopy, FiCheck } from "react-icons/fi";
import { isValidColor, toHexString, toRgbString, toHslString, parseRgbInput } from "../utils/colorUtils.js";
import { useClipboard } from "../hooks/useClipboard.js";

export default function ColorConverter() {
  const [hexInput, setHexInput] = useState("#7c5cfc");
  const [rgbInput, setRgbInput] = useState("124, 92, 252");
  const { copy, copiedValue } = useClipboard();

  const hexValid = isValidColor(hexInput);
  const hexResults = useMemo(
    () => ({
      hex: toHexString(hexInput),
      rgb: toRgbString(hexInput),
      hsl: toHslString(hexInput),
    }),
    [hexInput]
  );

  const rgbHex = useMemo(() => parseRgbInput(rgbInput), [rgbInput]);
  const rgbResults = rgbHex
    ? { hex: toHexString(rgbHex), rgb: toRgbString(rgbHex), hsl: toHslString(rgbHex) }
    : null;

  function Row({ label, value }) {
    return (
      <button
        onClick={() => copy(value)}
        disabled={!value}
        className="flex w-full items-center justify-between rounded-lg bg-ink/5 dark:bg-paper/10 px-3 py-2.5 text-sm font-mono-data disabled:opacity-40"
      >
        <span className="opacity-60">{label}</span>
        <span className="flex items-center gap-2">
          {value || "—"}
          {value && (copiedValue === value ? <FiCheck className="text-teal" /> : <FiCopy className="opacity-50" />)}
        </span>
      </button>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold">Color Converter</h1>
        <p className="mt-1 text-sm opacity-70">Convert live between HEX, RGB, and HSL as you type.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-2xl p-5">
          <div className="mb-4 flex items-center gap-3">
            <input
              type="color"
              value={hexValid ? hexInput : "#000000"}
              onChange={(e) => setHexInput(e.target.value)}
              className="h-11 w-11 cursor-pointer rounded-lg border-0"
            />
            <input
              value={hexInput}
              onChange={(e) => setHexInput(e.target.value)}
              placeholder="#7C5CFC"
              className={`flex-1 rounded-lg bg-ink/5 dark:bg-paper/10 px-3 py-2.5 font-mono-data text-sm outline-none ${
                !hexValid && hexInput ? "ring-2 ring-coral" : ""
              }`}
            />
          </div>
          {!hexValid && hexInput && <p className="mb-3 text-xs text-coral">That doesn't look like a valid color.</p>}
          <p className="mb-2 text-xs font-medium uppercase tracking-wide opacity-50">HEX → RGB → HSL</p>
          <div className="space-y-2">
            <Row label="HEX" value={hexResults.hex} />
            <Row label="RGB" value={hexResults.rgb} />
            <Row label="HSL" value={hexResults.hsl} />
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <div className="mb-4 flex items-center gap-3">
            <div
              className="h-11 w-11 shrink-0 rounded-lg"
              style={{ backgroundColor: rgbHex || "transparent", border: rgbHex ? "none" : "1px dashed currentColor" }}
            />
            <input
              value={rgbInput}
              onChange={(e) => setRgbInput(e.target.value)}
              placeholder="124, 92, 252"
              className={`flex-1 rounded-lg bg-ink/5 dark:bg-paper/10 px-3 py-2.5 font-mono-data text-sm outline-none ${
                !rgbHex && rgbInput ? "ring-2 ring-coral" : ""
              }`}
            />
          </div>
          {!rgbHex && rgbInput && (
            <p className="mb-3 text-xs text-coral">Enter three values 0–255, e.g. 124, 92, 252.</p>
          )}
          <p className="mb-2 text-xs font-medium uppercase tracking-wide opacity-50">RGB → HEX → HSL</p>
          <div className="space-y-2">
            <Row label="HEX" value={rgbResults?.hex} />
            <Row label="RGB" value={rgbResults?.rgb} />
            <Row label="HSL" value={rgbResults?.hsl} />
          </div>
        </div>
      </div>
    </div>
  );
}
