import { useCallback, useRef } from "react";
import { spawnEmojiRain } from "@/lib/spawnEmojiRain";

export function useEmojiRain() {
  const containerRef = useRef(null);

  const spawnRain = useCallback((emojiSrc, emojiAlt) => {
    spawnEmojiRain(containerRef.current, emojiSrc, emojiAlt);
  }, []);

  return { containerRef, spawnRain };
}
