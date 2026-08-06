import { BorderTrail } from "@/components/motion/border-trail";
import { MagneticLink } from "@/components/motion/magnetic-link";
import { TextReveal } from "@/components/motion/text-reveal";
import { profile } from "@/data/profile";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="hero shell" id="top">
      <div aria-hidden="true" className="hero__visual">
        <div className="hero__orbit hero__orbit--one" />
        <div className="hero__orbit hero__orbit--two" />
        <div className="hero__node hero__node--api">
          <span>API</span>
          <small>validated</small>
        </div>
        <div className="hero__node hero__node--db">
          <span>DB</span>
          <small>consistent</small>
        </div>
        <div className="hero__node hero__node--worker">
          <span>WORKER</span>
          <small>durable</small>
        </div>
        <div className="hero__signal">
          <span /> System healthy
        </div>
      </div>

      <div className="hero__copy">
        <BorderTrail>
          <span className="availability-dot" />
          {profile.availability}
        </BorderTrail>
        <p className="hero__role">{profile.role}</p>
        <h1>
          <TextReveal>{profile.headline}</TextReveal>
        </h1>
        <p className="hero__supporting">{profile.supportingLine}</p>
        <div className="hero__actions">
          <MagneticLink href="#work">Explore my work</MagneticLink>
          <MagneticLink
            className="magnetic-link--secondary"
            download
            href={siteConfig.resumeUrl}
          >
            Download résumé
          </MagneticLink>
        </div>
        <div className="hero__meta">
          <span>
            <span aria-hidden="true">⌖</span> {profile.location}
          </span>
          <a href={profile.socialLinks.github} rel="noreferrer" target="_blank">
            <span aria-hidden="true">&lt;/&gt;</span> GitHub
          </a>
          <a
            href={profile.socialLinks.linkedin}
            rel="noreferrer"
            target="_blank"
          >
            <span aria-hidden="true">↗</span> LinkedIn
          </a>
        </div>
      </div>

      <a className="hero__scroll" href="#proof">
        <span>Evidence, not adjectives</span>
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
