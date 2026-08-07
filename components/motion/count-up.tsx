"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef } from "react";

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const prefersReducedMotion = useReducedMotion();
  const parsed = useMemo(() => value.match(/^([^\d]*)([\d,.]+)(.*)$/), [value]);

  useEffect(() => {
    if (!parsed || !isInView || prefersReducedMotion) {
      if ((isInView || prefersReducedMotion) && ref.current) {
        ref.current.textContent = value;
      }
      return;
    }

    const numericValue = Number(parsed[2].replaceAll(",", ""));
    const decimals = parsed[2].includes(".")
      ? parsed[2].split(".")[1].length
      : 0;
    const formatter = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    const controls = animate(0, numericValue, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        if (ref.current) {
          ref.current.textContent = `${parsed[1]}${formatter.format(latest)}${parsed[3]}`;
        }
      },
    });

    return () => controls.stop();
  }, [isInView, parsed, prefersReducedMotion, value]);

  return (
    <span aria-label={value} ref={ref}>
      {parsed ? "0" : value}
    </span>
  );
}
