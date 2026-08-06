"use client";

import { motion, useReducedMotion } from "motion/react";

interface TextRevealProps {
  children: string;
  className?: string;
}

export function TextReveal({ children, className }: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = children.split(" ");

  return (
    <motion.span
      className={className}
      aria-label={children}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: prefersReducedMotion ? 0 : 0.045 },
        },
      }}
    >
      {words.map((word, index) => (
        <motion.span
          aria-hidden="true"
          className="text-reveal__word"
          key={`${word}-${index}`}
          variants={{
            hidden: prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: "0.55em", filter: "blur(7px)" },
            visible: { opacity: 1, y: 0, filter: "blur(0px)" },
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </motion.span>
  );
}
