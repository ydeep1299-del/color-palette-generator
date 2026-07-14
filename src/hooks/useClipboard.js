import { useState, useCallback } from "react";

export function useClipboard(resetDelay = 1500) {
  const [copiedValue, setCopiedValue] = useState(null);

  const copy = useCallback(
    async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedValue(text);
        setTimeout(() => setCopiedValue((current) => (current === text ? null : current)), resetDelay);
        return true;
      } catch {
        return false;
      }
    },
    [resetDelay]
  );

  return { copy, copiedValue };
}
