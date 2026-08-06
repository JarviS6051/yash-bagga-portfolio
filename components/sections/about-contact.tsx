import { MagneticLink } from "@/components/motion/magnetic-link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { achievements } from "@/data/achievements";
import { profile } from "@/data/profile";

export function AboutContact() {
  return (
    <>
      <section className="section shell about" id="about">
        <Reveal>
          <SectionHeading
            eyebrow="04 / About"
            title="Backend-first. Product-aware."
          />
        </Reveal>
        <div className="about__grid">
          <Reveal className="about__story">
            {profile.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal className="education-card" delay={0.08}>
            <span aria-hidden="true" className="education-card__mark">
              EDU
            </span>
            <p className="eyebrow">Education</p>
            <h3>{profile.education.institution}</h3>
            <p>{profile.education.degree}</p>
            <span>{profile.education.period}</span>
          </Reveal>
        </div>
        <div className="achievement-grid">
          {achievements.map((achievement, index) => (
            <Reveal delay={index * 0.06} key={achievement.title}>
              <a
                className="achievement-card"
                href={achievement.evidence}
                rel="noreferrer"
                target="_blank"
              >
                <strong>{achievement.metric}</strong>
                <h3>{achievement.title}</h3>
                <p>{achievement.detail}</p>
                <span aria-hidden="true" className="achievement-card__arrow">
                  ↗
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div aria-hidden="true" className="contact__glow" />
        <div className="shell contact__inner">
          <Reveal>
            <p className="eyebrow">
              05 / Let&apos;s build something dependable
            </p>
            <h2>
              Looking for a backend engineer who can own the whole system?
            </h2>
            <p>
              I’m open to backend roles in India and remotely, with selective
              product engineering work.
            </p>
            <div className="contact__actions">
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
