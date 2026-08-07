import { Reveal } from "@/components/motion/reveal";
import { TechnicalFrame } from "@/components/ui/technical-frame";
import { homepageCopy } from "@/data/content";
import { skillGroups } from "@/data/skills";

export function Capabilities() {
  return (
    <section className="wm-section wm-capabilities shell" id="stack">
      <Reveal className="wm-section__intro wm-section__intro--center">
        <p className="eyebrow">{homepageCopy.capabilities.eyebrow}</p>
        <h2>{homepageCopy.capabilities.title}</h2>
        <p>{homepageCopy.capabilities.description}</p>
      </Reveal>
      <div className="wm-capabilities__grid">
        {skillGroups.map((group, index) => (
          <Reveal
            className={`wm-capability wm-capability--${index + 1}`}
            delay={index * 0.1}
            key={group.title}
          >
            <TechnicalFrame
              accent={index % 2 === 0 ? "mint" : "coral"}
              index={`0${index + 1}`}
              label="[ SYSTEM DOMAIN ]"
            >
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </TechnicalFrame>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
