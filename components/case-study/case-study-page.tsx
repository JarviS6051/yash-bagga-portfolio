import { ArchitectureExplorer } from "@/components/case-study/architecture-explorer";
import { CaseDemo } from "@/components/case-study/case-demo";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { TechnicalFrame } from "@/components/ui/technical-frame";
import type { CaseStudy, Project } from "@/types/portfolio";

export function CaseStudyPage({
  project,
  study,
}: {
  project: Project;
  study: CaseStudy;
}) {
  const externalLinks = project.links.filter(
    (link) => link.kind !== "case-study",
  );

  return (
    <main id="main-content" className="case-study wm-case">
      <header className="wm-case__hero">
        <div aria-hidden="true" className="wm-grid" />
        <span aria-hidden="true" className="crosshair crosshair--tl" />
        <span aria-hidden="true" className="crosshair crosshair--tr" />
        <div className="shell">
          {/* vinext serves this internal route without the Next client-link proxy. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="back-link" href="/#work">
            <span aria-hidden="true">←</span>Back to selected systems
          </a>
          <Reveal className="wm-case__title">
            <p className="eyebrow">{study.kicker}</p>
            <h1>{project.title}</h1>
            <p>{study.summary}</p>
          </Reveal>
          <div className="wm-case__meta">
            <TechnicalFrame label="[ PERIOD ]">
              <strong>{project.period}</strong>
            </TechnicalFrame>
            <TechnicalFrame label="[ FOCUS ]">
              <strong>{project.eyebrow}</strong>
            </TechnicalFrame>
            <TechnicalFrame label="[ STACK ]">
              <div className="tag-list">
                {project.stack.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </TechnicalFrame>
          </div>
          {externalLinks.length ? (
            <div className="wm-case__links">
              {externalLinks.map((link) => (
                <a
                  href={link.href}
                  key={link.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </header>

      <section className="wm-section shell wm-case__context">
        <Reveal>
          <TechnicalFrame index="01" label="[ CHALLENGE ]">
            <p>{study.challenge}</p>
          </TechnicalFrame>
        </Reveal>
        <Reveal delay={0.1}>
          <TechnicalFrame accent="coral" index="02" label="[ OWNERSHIP ]">
            <p>{study.ownership}</p>
          </TechnicalFrame>
        </Reveal>
      </section>

      <section
        className="wm-section shell wm-case__architecture"
        aria-labelledby="architecture-title"
      >
        <Reveal className="wm-section__intro">
          <p className="eyebrow">{"// SYSTEM MAP"}</p>
          <h2 id="architecture-title">Trace the system.</h2>
          <p>
            Select each component to follow its responsibility through the
            system.
          </p>
        </Reveal>
        <Reveal>
          <TechnicalFrame label="[ INTERACTIVE ARCHITECTURE ]" index="MAP.01">
            <ArchitectureExplorer steps={study.architecture} />
          </TechnicalFrame>
        </Reveal>
      </section>

      <section className="wm-section shell wm-case__demo">
        <Reveal className="wm-section__intro">
          <p className="eyebrow">{study.demo.sectionLabel}</p>
          <h2>{study.demo.sectionHeading}</h2>
        </Reveal>
        <Reveal>
          <CaseDemo demo={study.demo} />
        </Reveal>
      </section>

      <section className="wm-section shell wm-case__decisions">
        {study.sections.map((section, index) => (
          <Reveal delay={index * 0.08} key={section.title}>
            <TechnicalFrame
              accent={index % 2 ? "coral" : "mint"}
              index={String(index + 1).padStart(2, "0")}
              label="[ ENGINEERING DECISION ]"
            >
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets ? (
                <div className="tag-list">
                  {section.bullets.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              ) : null}
            </TechnicalFrame>
          </Reveal>
        ))}
      </section>

      <section className="wm-section shell wm-case__outcomes">
        <Reveal>
          <p className="eyebrow">{"// ENGINEERING OUTCOMES"}</p>
          <h2>What this demonstrates.</h2>
          <ul>
            {study.outcomes.map((outcome) => (
              <li key={outcome}>
                <span aria-hidden="true">✓</span>
                {outcome}
              </li>
            ))}
          </ul>
          {study.caveat ? (
            <aside className="caveat">
              <strong>Important constraint</strong>
              <p>{study.caveat}</p>
            </aside>
          ) : null}
        </Reveal>
      </section>

      <section className="case-next">
        <div className="shell">
          <p className="eyebrow">{"// CONTINUE EXPLORING"}</p>
          <a href={project.slug === "repex" ? "/work/exkuu" : "/work/repex"}>
            Next case study: {project.slug === "repex" ? "ExKuu" : "Repex"}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
