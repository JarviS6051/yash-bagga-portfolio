import { MagneticLink } from "@/components/motion/magnetic-link";
import { Reveal } from "@/components/motion/reveal";
import { TechnicalFrame } from "@/components/ui/technical-frame";
import { achievements } from "@/data/achievements";
import { homepageCopy } from "@/data/content";
import { profile } from "@/data/profile";

export function AboutContact() {
  return (
    <>
      <section className="wm-section wm-about shell" id="about">
        <Reveal className="wm-section__intro">
          <p className="eyebrow">{homepageCopy.about.eyebrow}</p>
          <h2>{homepageCopy.about.title}</h2>
        </Reveal>
        <div className="wm-about__grid">
          <Reveal>
            <TechnicalFrame
              className="wm-about__story"
              index="BIO.01"
              label="[ ABOUT ]"
            >
              {profile.biography.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </TechnicalFrame>
          </Reveal>
          <Reveal delay={0.1}>
            <TechnicalFrame
              accent="coral"
              className="wm-education"
              index="EDU.01"
              label="[ EDUCATION ]"
            >
              <strong>{profile.education.period}</strong>
              <h3>{profile.education.institution}</h3>
              <p>{profile.education.degree}</p>
            </TechnicalFrame>
          </Reveal>
        </div>
        <div className="wm-achievements">
          {achievements.map((achievement, index) => {
            const card = (
              <TechnicalFrame
                accent={index % 2 ? "coral" : "mint"}
                index={`0${index + 1}`}
                label="[ EVIDENCE ]"
              >
                <strong>{achievement.metric}</strong>
                <h3>{achievement.title}</h3>
                <p>{achievement.detail}</p>
                {achievement.evidence ? (
                  <span aria-hidden="true">↗</span>
                ) : null}
              </TechnicalFrame>
            );

            return (
              <Reveal delay={index * 0.1} key={achievement.title}>
                {achievement.evidence ? (
                  <a
                    href={achievement.evidence}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {card}
                  </a>
                ) : (
                  card
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="wm-contact" id="contact">
        <div aria-hidden="true" className="wm-grid" />
        <span aria-hidden="true" className="crosshair crosshair--tl" />
        <span aria-hidden="true" className="crosshair crosshair--tr" />
        <div className="shell wm-contact__inner">
          <Reveal>
            <p className="eyebrow">{homepageCopy.contact.eyebrow}</p>
            <h2>{homepageCopy.contact.title}</h2>
            <p>{homepageCopy.contact.description}</p>
            <div className="wm-contact__actions">
              <MagneticLink href={`mailto:${profile.email}`}>
                Email me
              </MagneticLink>
              <MagneticLink
                className="magnetic-link--secondary"
                external
                href={profile.socialLinks.linkedin}
              >
                LinkedIn
              </MagneticLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
