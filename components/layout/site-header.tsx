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
          <span className="brand__identity">
            <strong>Yash Bagga</strong>
            <small>Backend systems</small>
          </span>
        </a>
        <div
          aria-label={profile.availability}
          className="site-header__status"
          role="status"
          title={profile.availability}
        >
          <span aria-hidden="true" />
          Available
        </div>
        <nav aria-label="Primary navigation" className="site-nav">
          {siteConfig.navigation.map((item, index) => (
            <a href={item.href} key={item.href}>
              <span aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="resume-link" download href={siteConfig.resumeUrl}>
          <span>Résumé</span>
          <span aria-hidden="true">↓</span>
        </a>
        <a
          aria-label={`Email ${profile.name}`}
          className="site-header__mobile-cta"
          href={`mailto:${profile.email}`}
        >
          Email <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
