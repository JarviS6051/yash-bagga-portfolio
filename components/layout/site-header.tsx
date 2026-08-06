import { siteConfig } from "@/config/site";
import { profile } from "@/data/profile";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner shell">
        {/* vinext serves internal anchors without the Next client-link proxy. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a aria-label="Yash Bagga, home" className="brand" href="/">
          <span className="brand__mark">YB</span>
          <span className="brand__text">Yash Bagga</span>
        </a>
        <nav aria-label="Primary navigation" className="site-nav">
          {siteConfig.navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="resume-link" download href={siteConfig.resumeUrl}>
          <span aria-hidden="true">↓</span>
          <span>Résumé</span>
        </a>
        <a
          aria-label={`Email ${profile.name}`}
          className="site-header__mobile-cta"
          href={`mailto:${profile.email}`}
        >
          Let&apos;s talk
        </a>
      </div>
    </header>
  );
}
