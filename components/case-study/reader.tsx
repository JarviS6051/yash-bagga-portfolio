"use client";

import { useState, useRef, type ReactNode } from "react";
import { Glyph } from "@/components/ui/glyph";

const sections = [
  ["overview", "Overview", "projects"],
  ["architecture", "Architecture", "settings"],
  ["demo", "Interactive demo", "terminal"],
  ["decisions", "Decisions", "skills"],
  ["outcomes", "Outcomes", "check"],
] as const;

export function Reader({
  children,
  next,
}: {
  children: ReactNode;
  next: ReactNode;
}) {
  const [current, setCurrent] = useState<string>("overview");
  const pane = useRef<HTMLDivElement>(null);
  function updateSection() {
    const el = pane.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    const last = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
    const active = sections.findLast(([id]) => {
      const section = document.getElementById(id);
      return section && section.getBoundingClientRect().top <= top + 48;
    });
    setCurrent(last ? "outcomes" : (active?.[0] ?? "overview"));
  }
  return (
    <div className="study-reader">
      <nav className="study-index" aria-label="Case study sections">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="back-link" href="/#work">
          <Glyph name="left" />
          All projects
        </a>
        <div className="study-links">
          <strong>In this study</strong>
          {sections.map(([id, label, icon]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={current === id ? "location" : undefined}
            >
              <Glyph name={icon} size={17} />
              {label}
            </a>
          ))}
        </div>
        <select
          aria-label="Jump to section"
          value={current}
          onChange={(e) => {
            const target = document.getElementById(e.target.value);
            target?.scrollIntoView({ block: "start" });
            target?.focus({ preventScroll: true });
          }}
        >
          {sections.map(([id, label]) => (
            <option value={id} key={id}>
              {label}
            </option>
          ))}
        </select>
        <div className="study-more">
          <strong>Next case study</strong>
          {next}
        </div>
      </nav>
      <div
        className="study-pane"
        tabIndex={0}
        role="region"
        aria-label="Case study"
        ref={pane}
        onScroll={updateSection}
      >
        <div className="study-paper">{children}</div>
      </div>
    </div>
  );
}
