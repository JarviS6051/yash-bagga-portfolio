import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div>
          <p className="site-footer__name">Yash Bagga</p>
          <p className="site-footer__note">
            Backend systems, production products, deliberate engineering.
          </p>
        </div>
        <div className="site-footer__links">
          <a href={profile.socialLinks.github} rel="noreferrer" target="_blank">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a
            href={profile.socialLinks.linkedin}
            rel="noreferrer"
            target="_blank"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${profile.email}`}>
            Email <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
