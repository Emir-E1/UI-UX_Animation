import { motion } from "motion/react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { useRef, useState, useCallback } from "react";
import { EMOJI_DATA } from "@/data/emoji";
import { useEmojiRain } from "@/hooks/useEmojiRain";

function ReactionBar({ children }) {
  const timer = useRef(null);
  const [isHover, setIsHover] = useState(false);
  const { containerRef, spawnRain } = useEmojiRain();

  const handleClick = useCallback(
    (emoji) => {
      spawnRain(emoji.src, emoji.alt);
    },
    [spawnRain],
  );

  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 pointer-events-none z-[9999]"
      />

      <HoverCard openDelay={200} closeDelay={100}>
        <HoverCardTrigger asChild>{children}</HoverCardTrigger>
        <HoverCardContent
          side="top"
          className="w-auto min-w-0 border-0 bg-transparent p-0 shadow-none ring-0 overflow-visible"
        >
          <motion.div
            className="bg-stone-200 border-2 items-center border-stone-300 drop-shadow-stone-300 rounded-full flex justify-center"
            animate={{
              paddingLeft: isHover ? "8px" : "16px",
              paddingRight: isHover ? "8px" : "16px",
              paddingTop: isHover ? "8px" : "16px",
              paddingBottom: isHover ? "8px" : "16px",
              gap: isHover ? "20px" : "10px",
            }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
          >
            {EMOJI_DATA.map((emoji) => (
              <motion.div
                key={emoji.key}
                className="text-4xl cursor-pointer overflow-visible flex items-center justify-center"
                whileHover={{ y: -10, scale: 2.5, rotate: 5, zIndex: 50 }}
                onClick={() => handleClick(emoji)}
                onMouseEnter={() => {
                  clearTimeout(timer.current);
                  setIsHover(true);
                }}
                onMouseLeave={() => {
                  timer.current = setTimeout(() => setIsHover(false), 100);
                }}
                transition={{
                  duration: 0.2,
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                }}
                style={{ transformOrigin: "bottom center" }}
              >
                <picture>
                  <source
                    srcSet={`https://fonts.gstatic.com/s/e/notoemoji/latest/${emoji.src}/512.webp`}
                    type="image/webp"
                  />
                  <img
                    src={`https://fonts.gstatic.com/s/e/notoemoji/latest/${emoji.src}/512.gif`}
                    alt={emoji.alt}
                    width="36"
                    height="36"
                  />
                </picture>
              </motion.div>
            ))}
          </motion.div>
        </HoverCardContent>
      </HoverCard>
    </>
  );
}

export default ReactionBar;
