import chroma from "chroma-js";

export function downloadFile(filename, content, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function paletteToJson(palette) {
  return JSON.stringify(
    {
      name: palette.name || "Untitled palette",
      colors: palette.colors,
      createdAt: palette.createdAt || new Date().toISOString(),
    },
    null,
    2
  );
}

export function paletteToCssVariables(colors) {
  const lines = colors.map((c, i) => `  --color-${i + 1}: ${c};`);
  return `:root {\n${lines.join("\n")}\n}\n`;
}

export function paletteToTailwindConfig(colors) {
  const lines = colors.map((c, i) => `        swatch${i + 1}: "${c}",`);
  return `// tailwind.config.js excerpt\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n${lines.join("\n")}\n      },\n    },\n  },\n};\n`;
}

export function paletteToPngUrl(colors, { width = 1000, height = 300 } = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const swatchWidth = width / colors.length;

  colors.forEach((color, i) => {
    ctx.fillStyle = chroma(color).hex();
    ctx.fillRect(i * swatchWidth, 0, swatchWidth, height);
    ctx.fillStyle = chroma.contrast(color, "#000") >= chroma.contrast(color, "#fff") ? "#000" : "#fff";
    ctx.font = "20px monospace";
    ctx.fillText(color.toUpperCase(), i * swatchWidth + 16, height - 24);
  });

  return canvas.toDataURL("image/png");
}

export function downloadPng(colors, filename = "palette.png") {
  const dataUrl = paletteToPngUrl(colors);
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  a.click();
}

export function encodePaletteToUrl(colors) {
  const params = new URLSearchParams();
  params.set("colors", colors.map((c) => c.replace("#", "")).join("-"));
  return `${window.location.origin}${window.location.pathname}#/generator?${params.toString()}`;
}

export function decodePaletteFromSearch(search) {
  const params = new URLSearchParams(search);
  const raw = params.get("colors");
  if (!raw) return null;
  return raw.split("-").map((h) => `#${h}`);
}
