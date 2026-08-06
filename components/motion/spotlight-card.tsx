"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  accent?: "coral" | "mint" | "amber";
}

export function SpotlightCard({
  children,
  className,
  accent = "mint",
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();

  function updateSpotlight(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spotlight-x",
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spotlight-y",
      `${event.clientY - bounds.top}px`,
    );
  }

  return (
    <motion.div
      className={cn("spotlight-card", `spotlight-card--${accent}`, className)}
      onPointerMove={updateSpotlight}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
