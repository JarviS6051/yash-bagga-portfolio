import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/data/skills";

export function Capabilities() {
  return (
    <section className="section shell" id="stack">
      <Reveal>
        <SectionHeading
          eyebrow="03 / Engineering stack"
          title="Depth where failure becomes expensive."
          description="No percentage bars. Just the technologies and system concerns I use to ship reliable software."
        />
      </Reveal>
      <div className="capability-grid">
        {skillGroups.map((group, index) => {
          return (
            <Reveal
              className="capability-card"
              delay={index * 0.06}
              key={group.title}
            >
              <span aria-hidden="true" className="capability-card__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
