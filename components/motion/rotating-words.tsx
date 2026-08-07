"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function RotatingWords({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || words.length < 2) return;
    const interval = window.setInterval(
      () => setIndex((current) => (current + 1) % words.length),
      2800,
    );
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, words.length]);

  return (
    <span className="rotating-words">
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          className="rotating-words__word"
          exit={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: -12, filter: "blur(4px)" }
          }
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 12, filter: "blur(4px)" }
          }
          key={words[index]}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
