import { useState, useEffect } from "react";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { MacFolder } from "./shell";
import { Glyph } from "@/components/ui/glyph";
import { Folder } from "./art";
import { library, type Screen } from "./model";

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="os-tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Documents({
  mac,
  page,
  open,
  siteUrl,
}: {
  mac: boolean;
  page: Exclude<Screen, "home" | "terminal" | "themes">;
  open: (p: Screen) => void;
  siteUrl: string;
}) {
  const [copied, setCopied] = useState("");
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(
      () => setCopied(""),
      copied === "Copied!" ? 2200 : 5500,
    );
    return () => clearTimeout(id);
  }, [copied]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("Copied!");
    } catch {
      setCopied("Select the email address above to copy it.");
    }
  }
  if (typeof page === "number") {
    const project = library[page];
    return (
      <>
        <button className="os-back" onClick={() => open("projects")}>
          <Glyph name="left" size={16} /> All projects
        </button>
        <h1>{project.title}</h1>
        <p className="os-meta">
          {project.eyebrow} · {project.period}
        </p>
        <p>{project.description}</p>
        <div
          className="os-actions"
          data-stores={project.links[0]?.kind === "play-store"}
        >
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href.startsWith("/") ? siteUrl + link.href : link.href}
              rel="noreferrer"
              target={link.kind === "case-study" ? undefined : "_blank"}
            >
              {link.kind === "live"
                ? "Open app"
                : link.kind === "case-study"
                  ? "Case study"
                  : link.label}{" "}
              <Glyph
                name={link.kind === "case-study" ? "right" : "link"}
                size={16}
              />
            </a>
          ))}
        </div>
        <ul className="os-list">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Tags items={project.stack} />
      </>
    );
  }
  switch (page) {
    case "projects":
      return (
        <>
          <h1>Projects</h1>
          <div className="os-index">
            {library.map((project, i) => (
              <button key={project.slug} onClick={() => open(i)}>
                {mac ? <MacFolder /> : <Folder index={i} />}
                <span>
                  <b>{project.title}</b>
                  <small>{project.eyebrow}</small>
                </span>
                <Glyph name="chevron" size={17} />
              </button>
            ))}
          </div>
        </>
      );
    case "experience":
      return (
        <>
          <h1>Experience</h1>
          {experience.map((job) => (
            <article key={job.employer}>
              <h2>{job.employer}</h2>
              <p className="os-meta">
                {job.role} · {job.period}
              </p>
              <p>{job.summary}</p>
              <details>
                <summary>
                  <Glyph name="chevron" size={16} />
                  What I built
                </summary>
                <ul className="os-list">
                  {job.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
          <article>
            <h2>Education</h2>
            <p>{profile.education.institution}</p>
            <p>
              {profile.education.degree} · {profile.education.period}
            </p>
          </article>
        </>
      );
    case "skills":
      return (
        <>
          <h1>Skills</h1>
          {skillGroups.map((group) => (
            <article key={group.title}>
              <h2>{group.title}</h2>
              <Tags items={group.skills} />
            </article>
          ))}
        </>
      );
    case "contact":
      return (
        <>
          <h1>Get in touch</h1>
          <p>{profile.availability}</p>
          <a className="os-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="os-actions">
            <a href={`mailto:${profile.email}`}>
              <Glyph name="contact" size={17} /> Email me
            </a>
            <button onClick={copy} data-copied={copied === "Copied!"}>
              <Glyph name={copied === "Copied!" ? "check" : "copy"} size={16} />
              {copied === "Copied!" ? "Copied" : "Copy email"}
            </button>
          </div>
          <div className="copy-status" role="status">
            {copied === "Copied!" ? "Email copied" : copied}
          </div>
          <div className="os-social">
            {Object.entries(profile.socialLinks).map(([key, href], i) => (
              <a href={href} key={key} target="_blank" rel="noreferrer">
                {["GitHub", "LinkedIn", "LeetCode"][i]}{" "}
                <Glyph name="link" size={15} />
              </a>
            ))}
          </div>
        </>
      );
  }
}
