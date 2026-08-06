import { Reveal } from "@/components/motion/reveal";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { Badge } from "@/components/ui/badge";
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
    <main className="case-study">
      <ScrollProgress />
      <header className="case-hero shell">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="back-link" href="/#work">
          <span aria-hidden="true">←</span>Back to selected work
        </a>
        <div className="case-hero__grid">
          <div>
            <p className="eyebrow">{study.kicker}</p>
            <h1>{project.title}</h1>
            <p className="case-hero__summary">{study.summary}</p>
            <div className="tag-list">
              {project.stack.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </div>
          <aside className="case-hero__aside">
            <div>
              <span>Period</span>
              <strong>{project.period}</strong>
            </div>
            <div>
              <span>Focus</span>
              <strong>{project.eyebrow}</strong>
            </div>
            {externalLinks.length > 0 ? (
              <div className="inline-links">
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
          </aside>
        </div>
      </header>

      <section className="case-context shell">
        <Reveal>
          <article>
            <p className="eyebrow">The challenge</p>
            <p>{study.challenge}</p>
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article>
            <p className="eyebrow">My ownership</p>
            <p>{study.ownership}</p>
          </article>
        </Reveal>
      </section>

      <section
        className="architecture shell"
        aria-labelledby="architecture-title"
      >
        <Reveal>
          <p className="eyebrow">System map</p>
          <h2 id="architecture-title">Architecture at a glance</h2>
        </Reveal>
        <div className="architecture__flow">
          {study.architecture.map((step, index) => (
            <Reveal
              className="architecture__step"
              delay={index * 0.05}
              key={step.label}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.label}</h3>
              <p>{step.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="case-sections shell">
        {study.sections.map((section, index) => (
          <Reveal className="case-section" key={section.title}>
            <div className="case-section__number">
              {String(index + 1).padStart(2, "0")}
            </div>
            <div>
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
            </div>
          </Reveal>
        ))}
      </section>

      <section className="outcomes shell">
        <Reveal>
          <p className="eyebrow">What this demonstrates</p>
          <h2>Engineering outcomes</h2>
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
          <p className="eyebrow">Continue exploring</p>
          <a href={project.slug === "repex" ? "/work/exkuu" : "/work/repex"}>
            Next case study: {project.slug === "repex" ? "ExKuu" : "Repex"}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
