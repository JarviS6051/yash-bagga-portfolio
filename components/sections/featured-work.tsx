import { CaseDemo } from "@/components/case-study/case-demo";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { TechnicalFrame } from "@/components/ui/technical-frame";
import { homepageCopy } from "@/data/content";
import { getCaseStudy, getFeaturedProjects } from "@/lib/portfolio";

export function FeaturedWork() {
  const featured = getFeaturedProjects();

  return (
    <section className="wm-section wm-work shell" id="work">
      <Reveal className="wm-section__intro wm-section__intro--center">
        <p className="eyebrow">{homepageCopy.work.eyebrow}</p>
        <h2>{homepageCopy.work.title}</h2>
        <p>{homepageCopy.work.description}</p>
      </Reveal>

      <div className="wm-work__grid">
        {featured.map((project, index) => {
          const record = getCaseStudy(project.slug);
          if (!record) return null;
          return (
            <Reveal
              className={`wm-project wm-project--${index + 1}`}
              delay={index * 0.1}
              key={project.slug}
            >
              <article>
                <TechnicalFrame
                  accent={project.accent === "coral" ? "coral" : "mint"}
                  index={`SYS.0${index + 1}`}
                  label={`[ ${project.eyebrow.toUpperCase()} ]`}
                >
                  <div className="wm-project__body">
                    <div className="wm-project__summary">
                      <div className="wm-project__head">
                        <span>{project.period}</span>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                      </div>
                      <div className="tag-list">
                        {project.stack.slice(0, 6).map((item) => (
                          <Badge key={item}>{item}</Badge>
                        ))}
                      </div>
                      <div className="wm-project__links">
                        {project.links.map((link) => (
                          <a
                            href={link.href}
                            key={link.href}
                            rel={
                              link.href.startsWith("http")
                                ? "noreferrer"
                                : undefined
                            }
                            target={
                              link.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                          >
                            {link.label}
                            <span aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    </div>
                    <CaseDemo compact demo={record.study.demo} />
                  </div>
                </TechnicalFrame>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
