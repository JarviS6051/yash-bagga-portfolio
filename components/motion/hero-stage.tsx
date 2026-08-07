"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ArchitectureStep } from "@/types/portfolio";

interface HeroStageProps {
  systems: Array<{
    title: string;
    kicker: string;
    accent: "mint" | "coral";
    architecture: ArchitectureStep[];
  }>;
}

export function HeroStage({ systems }: HeroStageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="hero-stage"
      initial={prefersReducedMotion ? false : "hidden"}
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12, delayChildren: 0.65 } },
      }}
    >
      <div aria-hidden="true" className="hero-stage__radar">
        <span />
        <span />
        <span />
      </div>
      {systems.map((system, systemIndex) => (
        <motion.article
          className={`hero-stage__panel hero-stage__panel--${system.accent} hero-stage__panel--${systemIndex + 1}`}
          key={system.title}
          variants={{
            hidden: { opacity: 0, y: 48, rotate: systemIndex === 0 ? -4 : 4 },
            visible: {
              opacity: 1,
              y: 0,
              rotate: systemIndex === 0 ? -2 : 2,
              transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
            },
          }}
          whileHover={prefersReducedMotion ? undefined : { y: -8, rotate: 0 }}
        >
          <div className="hero-stage__panel-head">
            <span>{system.kicker}</span>
            <span>SYS.0{systemIndex + 1}</span>
          </div>
          <h2>{system.title}</h2>
          <div className="hero-stage__flow">
            {system.architecture.slice(0, 5).map((step, index) => (
              <div className="hero-stage__node" key={step.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step.label}</strong>
              </div>
            ))}
          </div>
        </motion.article>
      ))}
      <motion.div
        className="hero-stage__status"
        variants={{
          hidden: { opacity: 0, scale: 0.8 },
          visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
          },
        }}
      >
        <span /> systems / observable
      </motion.div>
    </motion.div>
  );
}
