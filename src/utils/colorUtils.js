import chroma from "chroma-js";

/** Generate a single pleasant random color as a hex string. */
export function randomColor() {
  const hue = Math.floor(Math.random() * 360);
  const saturation = 0.45 + Math.random() * 0.4;
  const lightness = 0.42 + Math.random() * 0.28;
  return chroma.hsl(hue, saturation, lightness).hex();
}

/** Generate a palette of `count` random hex colors. */
export function randomPalette(count = 5) {
  return Array.from({ length: count }, randomColor);
}

/** Regenerate colors, keeping any index present in `lockedIndexes` untouched. */
export function regenerateUnlocked(colors, lockedIndexes) {
  return colors.map((c, i) => (lockedIndexes.has(i) ? c : randomColor()));
}

export function isValidColor(value) {
  if (!value) return false;
  try {
    return chroma.valid(value.trim());
  } catch {
    return false;
  }
}

export function toRgbString(hex) {
  if (!isValidColor(hex)) return "";
  const [r, g, b] = chroma(hex).rgb();
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}

export function toHslString(hex) {
  if (!isValidColor(hex)) return "";
  const [h, s, l] = chroma(hex).hsl();
  const hue = Number.isNaN(h) ? 0 : Math.round(h);
  return `hsl(${hue}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

export function toHexString(hex) {
  if (!isValidColor(hex)) return "";
  return chroma(hex).hex();
}

export function parseRgbInput(input) {
  const match = input.match(/(-?\d+(\.\d+)?)/g);
  if (!match || match.length < 3) return null;
  const [r, g, b] = match.map(Number);
  if ([r, g, b].some((v) => Number.isNaN(v) || v < 0 || v > 255)) return null;
  return chroma(r, g, b, "rgb").hex();
}

export function contrastRatio(hexA, hexB) {
  if (!isValidColor(hexA) || !isValidColor(hexB)) return null;
  return chroma.contrast(hexA, hexB);
}

export function contrastLabel(ratio) {
  if (ratio === null) return { label: "Invalid color", level: "fail" };
  if (ratio >= 7) return { label: "AAA — excellent", level: "pass" };
  if (ratio >= 4.5) return { label: "AA — good for text", level: "pass" };
  if (ratio >= 3) return { label: "AA — large text only", level: "warn" };
  return { label: "Fails contrast guidelines", level: "fail" };
}

/** Readable text color (near-black or near-white) for a given background hex. */
export function readableTextColor(hex) {
  if (!isValidColor(hex)) return "#0b0e14";
  return chroma.contrast(hex, "#0b0e14") >= chroma.contrast(hex, "#f7f5f2")
    ? "#0b0e14"
    : "#f7f5f2";
}

export function harmony(hex, type) {
  if (!isValidColor(hex)) return [];
  const base = chroma(hex);
  const [h, s, l] = base.hsl();
  const hue = Number.isNaN(h) ? 0 : h;

  const at = (deg, sat = s, lig = l) => chroma.hsl((deg + 360) % 360, sat, lig).hex();

  switch (type) {
    case "complementary":
      return [hex, at(hue + 180)];
    case "analogous":
      return [at(hue - 30), hex, at(hue + 30)];
    case "triadic":
      return [hex, at(hue + 120), at(hue + 240)];
    case "monochromatic":
      return [0.85, 0.65, 0.5, 0.35, 0.2].map((lig) => chroma.hsl(hue, s, lig).hex());
    default:
      return [hex];
  }
}

export function extractDominantColors(imageData, count = 5) {
  const buckets = new Map();
  const data = imageData.data;
  let rTotal = 0, gTotal = 0, bTotal = 0, pixelCount = 0;

  for (let i = 0; i < data.length; i += 4 * 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
    if (a < 128) continue;
    rTotal += r; gTotal += g; bTotal += b; pixelCount++;

    const key = [Math.round(r / 24) * 24, Math.round(g / 24) * 24, Math.round(b / 24) * 24].join(",");
    buckets.set(key, (buckets.get(key) || 0) + 1);
  }

  const sorted = [...buckets.entries()].sort((a, b) => b[1] - a[1]);
  const dominant = sorted.slice(0, count).map(([key]) => {
    const [r, g, b] = key.split(",").map(Number);
    return chroma(r, g, b).hex();
  });

  while (dominant.length < count) dominant.push(randomColor());

  const average = pixelCount
    ? chroma(rTotal / pixelCount, gTotal / pixelCount, bTotal / pixelCount).hex()
    : "#7c5cfc";

  return { dominant, average };
}
