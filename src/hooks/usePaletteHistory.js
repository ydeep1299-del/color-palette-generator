import { useCallback, useRef, useState } from "react";

/** Undo/redo stack for an array-of-colors palette. */
export function usePaletteHistory(initial) {
  const [present, setPresent] = useState(initial);
  const past = useRef([]);
  const future = useRef([]);

  const set = useCallback((next) => {
    past.current.push(present);
    if (past.current.length > 50) past.current.shift();
    future.current = [];
    setPresent(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [present]);

  const undo = useCallback(() => {
    if (!past.current.length) return;
    const previous = past.current.pop();
    future.current.unshift(present);
    setPresent(previous);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [present]);

  const redo = useCallback(() => {
    if (!future.current.length) return;
    const next = future.current.shift();
    past.current.push(present);
    setPresent(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [present]);

  return {
    palette: present,
    setPalette: set,
    undo,
    redo,
    canUndo: past.current.length > 0,
    canRedo: future.current.length > 0,
  };
}
