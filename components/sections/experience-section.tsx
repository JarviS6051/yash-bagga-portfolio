import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { TechnicalFrame } from "@/components/ui/technical-frame";
import { homepageCopy } from "@/data/content";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section className="wm-section wm-experience" id="experience">
      <div className="shell">
        <Reveal className="wm-section__intro">
          <p className="eyebrow">{homepageCopy.experience.eyebrow}</p>
          <h2>{homepageCopy.experience.title}</h2>
          <p>{homepageCopy.experience.description}</p>
        </Reveal>
        <div className="wm-experience__list">
          {experience.map((item, index) => (
            <Reveal delay={index * 0.1} key={`${item.employer}-${item.role}`}>
              <TechnicalFrame
                accent={item.current ? "mint" : "coral"}
                className="wm-experience__item"
                index={`0${index + 1}`}
                label={item.current ? "[ ACTIVE ROLE ]" : "[ SHIPPED ROLE ]"}
              >
                <div className="wm-experience__identity">
                  <span>{item.period}</span>
                  <h3>{item.role}</h3>
                  <p>
                    {item.employer} · {item.location}
                  </p>
                </div>
                <div className="wm-experience__detail">
                  <p>{item.summary}</p>
                  <ul>
                    {item.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                  <div className="tag-list">
                    {item.technologies.map((technology) => (
                      <Badge key={technology}>{technology}</Badge>
                    ))}
                  </div>
                  {item.links.length ? (
                    <div className="wm-experience__links">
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
              </TechnicalFrame>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
