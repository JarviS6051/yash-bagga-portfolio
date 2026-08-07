"use client";

import type { MouseEvent, ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

interface MagneticLinkProps {
  children: ReactNode;
  href: string;
  className?: string;
  external?: boolean;
  download?: boolean;
}

export function MagneticLink({
  children,
  href,
  className,
  external = false,
  download = false,
}: MagneticLinkProps) {
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  function move(event: MouseEvent<HTMLAnchorElement>) {
    if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches)
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.16);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.16);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      className={cn("magnetic-link", className)}
      download={download}
      href={href}
      onMouseMove={move}
      onMouseLeave={reset}
      rel={external ? "noreferrer" : undefined}
      style={{ x: springX, y: springY }}
      target={external ? "_blank" : undefined}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
    >
      {children}
      <span aria-hidden="true">↗</span>
    </motion.a>
  );
}
