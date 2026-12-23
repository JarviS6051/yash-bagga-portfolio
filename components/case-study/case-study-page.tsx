import { Glyph } from "@/components/ui/glyph";
import { ArchitectureExplorer } from "./architecture-explorer";
import { CaseDemo } from "./case-demo";
import { Reader } from "./reader";
import { projects } from "@/data/projects";
import type { CaseStudy, Project } from "@/types/portfolio";

function StudyMark({ medical }: { medical: boolean }) {
  return (
    <div className="study-mark" data-medical={medical} aria-hidden="true">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {medical ? (
          <>
            <path
              opacity=".35"
              d="M32 9L52 16V30Q52 44 32 55Q12 44 12 30V16Z"
              fill="white"
              stroke="none"
            />
            <path d="M7 33H20L27 19L36 46L43 30H57" />
          </>
        ) : (
          <>
            <path d="M13 45V33M25 45V27M37 45V34M49 45V20" strokeWidth="7" />
            <path d="M10 24L25 13L36 20L51 9" opacity=".65" strokeWidth="3" />
          </>
        )}
      </svg>
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="study-tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function CaseStudyPage({
  project,
  study,
}: {
  project: Project;
  study: CaseStudy;
}) {
  const other = projects.find(
    (p) =>
      p.slug !== project.slug &&
      p.links.some((link) => link.kind === "case-study"),
  );
  const next = other && (
    <a href={other.links.find((link) => link.kind === "case-study")?.href}>
      {other.title}
      <Glyph name="right" />
    </a>
  );
  const links = project.links.filter((l) => l.kind !== "case-study");
  return (
    <Reader next={next}>
      <section id="overview" tabIndex={-1}>
        <header className="study-heading">
          <StudyMark medical={project.slug === "repex"} />
          <div>
            <span>
              {project.eyebrow} · {project.period}
            </span>
            <h1>{project.title}</h1>
          </div>
          {links.map((link) => (
            <a
              className="study-launch"
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              Open app <Glyph name="link" size={16} />
            </a>
          ))}
        </header>
        <p className="study-summary">{study.summary}</p>
        <Tags items={project.stack} />
        <h2>{study.kicker}</h2>
        <p>{study.challenge}</p>
        <h3>My role</h3>
        <p>{study.ownership}</p>
      </section>
      <section id="architecture" tabIndex={-1}>
        <h2>Trace the system</h2>
        <p>Select a component to see how it works.</p>
        <ArchitectureExplorer steps={study.architecture} />
      </section>
      <section id="demo" tabIndex={-1}>
        <h2>{study.demo.sectionHeading}</h2>
        <CaseDemo demo={study.demo} />
      </section>
      <section id="decisions" tabIndex={-1}>
        <h2>Engineering decisions</h2>
        {study.sections.map((section) => (
          <div key={section.title}>
            <h3>{section.title}</h3>
            {section.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {section.bullets && <Tags items={section.bullets} />}
          </div>
        ))}
      </section>
      <section id="outcomes" tabIndex={-1}>
        <h2>What this demonstrates</h2>
        <ul className="study-results">
          {study.outcomes.map((item) => (
            <li key={item}>
              <Glyph name="check" size={20} />
              {item}
            </li>
          ))}
        </ul>
        {study.caveat && (
          <aside>
            <h3>Model limitations</h3>
            <p>{study.caveat}</p>
          </aside>
        )}
        <footer className="case-next">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="back-link" href="/#work">
            <Glyph name="left" />
            All projects
          </a>
          <div>Next case study {next}</div>
        </footer>
      </section>
    </Reader>
  );
}
