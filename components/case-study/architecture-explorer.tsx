"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { ArchitectureStep } from "@/types/portfolio";

export function ArchitectureExplorer({ steps }: { steps: ArchitectureStep[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const active = steps[activeIndex];

  function selectWithKeyboard(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % steps.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + steps.length) % steps.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = steps.length - 1;
    }

    if (nextIndex === undefined) return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="architecture-explorer">
      <div
        aria-label="Architecture components"
        className="architecture-explorer__flow"
        role="tablist"
      >
        {steps.map((step, index) => (
          <button
            aria-controls={`architecture-panel-${index}`}
            aria-selected={index === activeIndex}
            id={`architecture-tab-${index}`}
            key={step.label}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => selectWithKeyboard(event, index)}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            role="tab"
            tabIndex={index === activeIndex ? 0 : -1}
            type="button"
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{step.label}</strong>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          aria-labelledby={`architecture-tab-${activeIndex}`}
          className="architecture-explorer__detail"
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
          id={`architecture-panel-${activeIndex}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          key={active.label}
          role="tabpanel"
          tabIndex={0}
          transition={{ duration: 0.25 }}
        >
          <span>
            ACTIVE COMPONENT / {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <h3>{active.label}</h3>
          <p>{active.detail}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
