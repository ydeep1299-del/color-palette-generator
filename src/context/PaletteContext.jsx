import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { randomPalette, regenerateUnlocked } from "../utils/colorUtils.js";
import { decodePaletteFromSearch } from "../utils/exportUtils.js";
import * as paletteService from "../services/paletteService.js";
import { usePaletteHistory } from "../hooks/usePaletteHistory.js";
import { useAuth } from "./AuthContext.jsx";

const PaletteContext = createContext(null);

function initialColors() {
  const fromUrl = decodePaletteFromSearch(window.location.hash.split("?")[1] || "");
  return fromUrl && fromUrl.length ? fromUrl : randomPalette(5);
}

export function PaletteProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const { palette: colors, setPalette: setColors, undo, redo, canUndo, canRedo } = usePaletteHistory(initialColors());
  const [locked, setLocked] = useState(() => new Set());
  const [favorites, setFavorites] = useState(new Set());
  const [saved, setSaved] = useState([]);
  const [loadingSaved, setLoadingSaved] = useState(true);

  const refreshSaved = useCallback(async () => {
    setLoadingSaved(true);
    try {
      const list = await paletteService.getPalettes(userId);
      setSaved(list);
    } catch (err) {
      toast.error(err.message || "Could not load saved palettes");
    } finally {
      setLoadingSaved(false);
    }
  }, [userId]);

  // Re-fetch whenever the signed-in user changes (login, logout, switch account)
  useEffect(() => {
    refreshSaved();
  }, [refreshSaved]);

  // Ambient background reacts to the two most saturated colors in the palette
  useEffect(() => {
    if (!colors?.length) return;
    document.documentElement.style.setProperty("--ambient-a", colors[0]);
    document.documentElement.style.setProperty("--ambient-b", colors[Math.min(2, colors.length - 1)]);
  }, [colors]);

  const generate = useCallback(() => {
    setColors((current) => regenerateUnlocked(current, locked));
  }, [locked, setColors]);

  const toggleLock = useCallback((index) => {
    setLocked((prev) => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
  }, []);

  const toggleFavorite = useCallback((index) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(index) ? next.delete(index) : next.add(index);
      return next;
    });
  }, []);

  const updateColor = useCallback(
    (index, hex) => {
      setColors((current) => current.map((c, i) => (i === index ? hex : c)));
    },
    [setColors]
  );

  const reorderColors = useCallback(
    (fromIndex, toIndex) => {
      setColors((current) => {
        const next = [...current];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        return next;
      });
    },
    [setColors]
  );

  const savePalette = useCallback(
    async (nameOrOptions) => {
      const isOptions = typeof nameOrOptions === "object" && nameOrOptions !== null;
      const name = isOptions ? nameOrOptions.name : nameOrOptions;
      const paletteColors = isOptions && nameOrOptions.colors ? nameOrOptions.colors : colors;
      const entry = await paletteService.savePalette({ name, colors: paletteColors }, userId);
      await refreshSaved();
      toast.success(`Saved "${entry.name}"`);
      return entry;
    },
    [colors, refreshSaved, userId]
  );

  const renamePalette = useCallback(
    async (id, name) => {
      await paletteService.renamePalette(id, name, userId);
      await refreshSaved();
      toast.success("Palette renamed");
    },
    [refreshSaved, userId]
  );

  const removePalette = useCallback(
    async (id) => {
      await paletteService.deletePalette(id, userId);
      await refreshSaved();
      toast("Palette deleted", { icon: "🗑️" });
    },
    [refreshSaved, userId]
  );

  const value = useMemo(
    () => ({
      colors,
      setColors,
      locked,
      favorites,
      generate,
      toggleLock,
      toggleFavorite,
      updateColor,
      reorderColors,
      undo,
      redo,
      canUndo,
      canRedo,
      saved,
      loadingSaved,
      savePalette,
      renamePalette,
      removePalette,
      refreshSaved,
    }),
    [colors, locked, favorites, generate, toggleLock, toggleFavorite, updateColor, reorderColors, undo, redo, canUndo, canRedo, saved, loadingSaved, savePalette, renamePalette, removePalette, refreshSaved]
  );

  return <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>;
}

export function usePalette() {
  const ctx = useContext(PaletteContext);
  if (!ctx) throw new Error("usePalette must be used within a PaletteProvider");
  return ctx;
}
