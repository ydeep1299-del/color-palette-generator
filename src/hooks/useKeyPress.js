import { useEffect } from "react";

/** Fires `callback` when `targetKey` is pressed, ignoring text input fields. */
export function useKeyPress(targetKey, callback, deps = []) {
  useEffect(() => {
    function handler(e) {
      const tag = e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.target.isContentEditable) return;
      if (e.code === targetKey || e.key === targetKey) {
        e.preventDefault();
        callback(e);
      }
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
