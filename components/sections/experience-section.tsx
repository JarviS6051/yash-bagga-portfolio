import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section className="section section--muted" id="experience">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Production experience"
            title="Ownership across the stack."
            description="From identity and data models to the product flows that users actually touch."
          />
        </Reveal>
        <div className="experience-list">
          {experience.map((item, index) => (
            <Reveal
              className="experience-item"
              delay={index * 0.07}
              key={`${item.employer}-${item.role}`}
            >
              <div className="experience-item__rail">
                <span
                  className={
                    item.current
                      ? "experience-dot experience-dot--current"
                      : "experience-dot"
                  }
                />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="experience-item__heading">
                <p>{item.period}</p>
                <h3>{item.role}</h3>
                <span>
                  {item.employer} · {item.location}
                </span>
              </div>
              <div className="experience-item__body">
                <p>{item.summary}</p>
                <ul>
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
                <div className="tag-list">
                  {item.technologies.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
                {item.links.length > 0 ? (
                  <div className="inline-links">
                    {item.links.map((link) => (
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
