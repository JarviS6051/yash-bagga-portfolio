import { Desktop } from "./desktop/desktop";
import "./desktop/desktop.css";
import "./desktop/shell.css";
import "./desktop/controls.css";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { siteConfig } from "@/config/site";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Backend Software Engineer",
    email: `mailto:${profile.email}`,
    url: siteConfig.canonicalUrl,
    sameAs: [
      profile.socialLinks.github,
      profile.socialLinks.linkedin,
      profile.socialLinks.leetcode,
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.institution,
    },
    knowsAbout: [
      "Go",
      "PostgreSQL",
      "REST APIs",
      "Docker",
      "Google Cloud Platform",
      "Flutter",
      "React Native",
    ],
  };
  const serializedStructuredData = JSON.stringify(structuredData).replaceAll(
    "<",
    "\\u003c",
  );

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: serializedStructuredData }}
        type="application/ld+json"
      />
      <Desktop />
      <noscript>
        <style>{".yash-os, .skip-link {display:none!important}"}</style>
        <article className="os-static">
          <h1>{profile.name}</h1>
          <p>{profile.biography[0]}</p>
          <a href={siteConfig.resumeUrl}>Download résumé</a> ·{" "}
          <a href={`mailto:${profile.email}`}>Email Yash</a> ·{" "}
          <a href={profile.socialLinks.github}>GitHub</a>
          {projects.map((project) => (
            <section key={project.slug}>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              {project.links.map((link) => (
                <a href={link.href} key={link.href}>
                  {link.label} ↗{" "}
                </a>
              ))}
            </section>
          ))}
        </article>
      </noscript>
    </>
  );
}
