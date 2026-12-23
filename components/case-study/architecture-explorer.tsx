"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { ArchitectureStep } from "@/types/portfolio";

export function ArchitectureExplorer({ steps }: { steps: ArchitectureStep[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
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
            aria-controls="architecture-panel"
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
      <div
        aria-labelledby={`architecture-tab-${activeIndex}`}
        className="architecture-explorer__detail"
        id="architecture-panel"
        role="tabpanel"
        tabIndex={0}
      >
        <span>
          Component {activeIndex + 1} of {steps.length}
        </span>
        <h3>{active.label}</h3>
        <p>{active.detail}</p>
      </div>
    </div>
  );
}
