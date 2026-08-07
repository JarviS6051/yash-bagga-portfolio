import { BorderTrail } from "@/components/motion/border-trail";
import { HeroStage } from "@/components/motion/hero-stage";
import { MagneticLink } from "@/components/motion/magnetic-link";
import { Reveal } from "@/components/motion/reveal";
import { RotatingWords } from "@/components/motion/rotating-words";
import { caseStudies } from "@/data/case-studies";
import { homepageCopy } from "@/data/content";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { siteConfig } from "@/config/site";

export function Hero() {
  const systems = caseStudies.map((study, index) => ({
    title:
      projects.find((project) => project.slug === study.projectSlug)?.title ??
      study.projectSlug,
    kicker: index === 0 ? "durable processing" : "prediction contracts",
    accent: index === 0 ? ("mint" as const) : ("coral" as const),
    architecture: study.architecture,
  }));

  return (
    <section className="wm-hero" id="top">
      <div aria-hidden="true" className="wm-grid" />
      <div aria-hidden="true" className="wm-hero__glow" />
      <div aria-hidden="true" className="wm-hero__rail wm-hero__rail--top" />
      <div aria-hidden="true" className="wm-hero__rail wm-hero__rail--bottom" />
      <span aria-hidden="true" className="crosshair crosshair--tl" />
      <span aria-hidden="true" className="crosshair crosshair--tr" />
      <span aria-hidden="true" className="crosshair crosshair--bl" />
      <span aria-hidden="true" className="crosshair crosshair--br" />

      <div className="shell wm-hero__inner">
        <Reveal className="wm-hero__badge">
          <BorderTrail>
            <span className="availability-dot" />
            {profile.availability}
          </BorderTrail>
        </Reveal>

        <Reveal className="wm-hero__heading" delay={0.08}>
          <p className="eyebrow">{homepageCopy.hero.eyebrow}</p>
          <h1 aria-label={homepageCopy.hero.accessibleHeadline}>
            Backend systems{" "}
            <span>
              built for <RotatingWords words={profile.heroTerms} />
            </span>
          </h1>
        </Reveal>

        <Reveal className="wm-hero__support" delay={0.16}>
          <p>{homepageCopy.hero.support}</p>
          <div className="wm-hero__actions">
            <MagneticLink href="#work">Explore systems</MagneticLink>
            <MagneticLink
              className="magnetic-link--secondary"
              download
              href={siteConfig.resumeUrl}
            >
              Download résumé
            </MagneticLink>
          </div>
        </Reveal>

        <HeroStage systems={systems} />

        <div className="wm-hero__meta">
          <span>LOC / {profile.location}</span>
          <span>FOCUS / GO · POSTGRESQL · CLOUD</span>
          <span>STATUS / AVAILABLE</span>
        </div>
      </div>
    </section>
  );
}
