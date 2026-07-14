# Hue — Color Palette Studio

A polished, portfolio-ready color palette generator built with React (Vite), Tailwind CSS v4,
Chroma.js, Framer Motion, and React Router.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Features

- **Dashboard** — welcome hero, feature cards, live stats, recently saved palettes.
- **Palette Generator** — 5-color palettes with lock/unlock, favorite, drag-to-reorder,
  inline color editing, spacebar shortcut, undo/redo, shuffle-unlocked, and copy-all.
- **Color Converter** — live HEX ⇄ RGB ⇄ HSL conversion with input validation.
- **Image Color Extractor** — drag-and-drop upload, Canvas-based dominant color + average
  color extraction, save straight to your library.
- **Saved Palettes** — rename, delete, search, and sort (newest / alphabetical), backed by
  `src/services/paletteService.js`.
- **Extras** — complementary / analogous / triadic / monochromatic harmony generator,
  gradient generator, WCAG contrast checker, color-blindness simulator (protanopia,
  deuteranopia, tritanopia), export to PNG / JSON / CSS variables / Tailwind config,
  and shareable palette URLs.
- Dark/light theme with persisted preference, glassmorphism UI, and an ambient background
  that recolors itself to match the active palette.

## Swapping in Firebase

Persistence currently lives in `src/services/paletteService.js` and is backed by
`localStorage`, so the app runs with zero setup. To move to Firebase Firestore, replace the
internals of `getPalettes`, `savePalette`, `renamePalette`, and `deletePalette` with Firestore
calls — no component code needs to change, since everything goes through this service and the
`PaletteContext`.

## Project structure

```
src/
  components/   layout, ui, palette, upload
  pages/        Home, PaletteGenerator, ColorConverter, ImageExtractor, SavedPalettes, About, NotFound
  hooks/        useLocalStorage, useKeyPress, useClipboard, usePaletteHistory
  context/      ThemeContext, PaletteContext
  services/     paletteService (storage layer)
  utils/        colorUtils, exportUtils
```
