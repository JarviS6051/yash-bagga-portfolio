import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedProjects, getSupportingProjects } from "@/lib/portfolio";

export function FeaturedWork() {
  const featured = getFeaturedProjects();
  const supporting = getSupportingProjects();

  return (
    <section className="section shell" id="work">
      <Reveal>
        <SectionHeading
          eyebrow="01 / Selected engineering"
          title="Systems with real constraints."
          description="The interesting work is in the boundaries: retries, authorization, consistency, and the contracts between product and infrastructure."
        />
      </Reveal>

      <div className="featured-grid">
        {featured.map((project, index) => (
          <Reveal delay={index * 0.1} key={project.slug}>
            <SpotlightCard accent={project.accent} className="project-card">
              <div className="project-card__topline">
                <span>{project.eyebrow}</span>
                <span>{project.period}</span>
              </div>
              <div>
                <h3>{project.title}</h3>
                <p className="project-card__description">
                  {project.description}
                </p>
              </div>
              <ul className="project-card__highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="tag-list">
                {project.stack.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
              <div className="project-card__links">
                {project.links.map((link) => (
                  <a
                    href={link.href}
                    key={link.href}
                    rel={
                      link.href.startsWith("http") ? "noreferrer" : undefined
                    }
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                  >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <div className="supporting-work" aria-label="Production work">
        <p className="supporting-work__label">Also shipped in production</p>
        {supporting.map((project) => (
          <article className="supporting-project" key={project.slug}>
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
            <div className="supporting-project__meta">
              <span>{project.stack.slice(0, 3).join(" · ")}</span>
              <div>
                {project.links.map((link) => (
                  <a
                    aria-label={`${project.title} on ${link.label}`}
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
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
