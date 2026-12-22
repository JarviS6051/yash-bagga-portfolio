"use client";
import { Glyph } from "@/components/ui/glyph";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { CaseStudyDemo } from "@/types/portfolio";
import { TechnicalFrame } from "@/components/ui/technical-frame";

export function CaseDemo({
  demo,
  compact = false,
}: {
  demo: CaseStudyDemo;
  compact?: boolean;
}) {
  return demo.kind === "job-lifecycle" ? (
    <JobLifecycle demo={demo} compact={compact} />
  ) : (
    <RoleContracts demo={demo} compact={compact} />
  );
}

function JobLifecycle({
  demo,
  compact,
}: {
  demo: Extract<CaseStudyDemo, { kind: "job-lifecycle" }>;
  compact: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const active = demo.stages[activeIndex];
  const complete = activeIndex === demo.stages.length - 1;

  return (
    <TechnicalFrame
      className={compact ? "case-demo case-demo--compact" : "case-demo"}
      label="[ DURABLE JOB ]"
      index="SIM.01"
    >
      <div className="case-demo__heading">
        <div>
          <h3>{demo.title}</h3>
          <p>{demo.description}</p>
        </div>
        <span className="case-demo__live">
          <i /> deterministic
        </span>
      </div>
      <div aria-label="Job lifecycle stages" className="lifecycle" role="group">
        {demo.stages.map((stage, index) => (
          <button
            aria-current={index === activeIndex ? "step" : undefined}
            className={
              index <= activeIndex
                ? "lifecycle__stage lifecycle__stage--active"
                : "lifecycle__stage"
            }
            key={stage.id}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {stage.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          aria-live="polite"
          className="case-demo__readout"
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          key={active.id}
          transition={{ duration: 0.25 }}
        >
          <span>{active.signal}</span>
          <strong>{active.label}</strong>
          <p>{active.detail}</p>
        </motion.div>
      </AnimatePresence>
      <div className="case-demo__controls">
        <button
          className="demo-button demo-button--primary"
          onClick={() => setActiveIndex(complete ? 0 : activeIndex + 1)}
          type="button"
        >
          {complete ? demo.resetLabel : demo.actionLabel}
          <Glyph name={complete ? "reload" : "right"} size={17} />
        </button>
        {activeIndex > 0 && !complete ? (
          <button
            className="demo-button"
            onClick={() => setActiveIndex(0)}
            type="button"
          >
            {demo.resetLabel}
          </button>
        ) : null}
      </div>
    </TechnicalFrame>
  );
}

function RoleContracts({
  demo,
  compact,
}: {
  demo: Extract<CaseStudyDemo, { kind: "role-contracts" }>;
  compact: boolean;
}) {
  const [activeId, setActiveId] = useState(demo.roles[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const active =
    demo.roles.find((role) => role.id === activeId) ?? demo.roles[0];
  const fields = [
    ["01 / INPUT", active.input],
    ["02 / MODEL", active.model],
    ["03 / EXPLAIN", active.explanation],
    ["04 / STORE", active.persistence],
  ];

  function selectWithKeyboard(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % demo.roles.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + demo.roles.length) % demo.roles.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = demo.roles.length - 1;
    }

    if (nextIndex === undefined) return;

    event.preventDefault();
    setActiveId(demo.roles[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <TechnicalFrame
      accent="coral"
      className={compact ? "case-demo case-demo--compact" : "case-demo"}
      label="[ ROLE CONTRACTS ]"
      index="SIM.02"
    >
      <div className="case-demo__heading">
        <div>
          <h3>{demo.title}</h3>
          <p>{demo.description}</p>
        </div>
        <span className="case-demo__live">
          <i /> explicit contracts
        </span>
      </div>
      <div aria-label="Prediction role" className="role-tabs" role="tablist">
        {demo.roles.map((role, index) => (
          <button
            aria-controls="role-panel"
            aria-selected={role.id === activeId}
            id={`role-tab-${role.id}`}
            key={role.id}
            onClick={() => setActiveId(role.id)}
            onKeyDown={(event) => selectWithKeyboard(event, index)}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            role="tab"
            tabIndex={role.id === activeId ? 0 : -1}
            type="button"
          >
            {role.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          aria-labelledby={`role-tab-${active.id}`}
          className="contract-flow"
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
          id="role-panel"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          key={active.id}
          role="tabpanel"
          tabIndex={0}
          transition={{ duration: 0.28 }}
        >
          {fields.map(([label, value]) => (
            <div className="contract-flow__step" key={label}>
              <span>{label}</span>
              <p>{value}</p>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
      <p className="case-demo__limitation">
        <span aria-hidden="true">!</span>
        {demo.limitation}
      </p>
    </TechnicalFrame>
  );
}
