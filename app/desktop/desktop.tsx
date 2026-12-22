"use client";

import { profile } from "@/data/profile";
import { siteConfig } from "@/config/site";

import { experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { Doc, Folder, Landscape, Mark } from "./art";

import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  useCallback,
  useReducer,
  type CSSProperties,
  type ReactNode,
} from "react";

import { Personalize, Startup, ToolIcon } from "./personalize";
import {
  files,
  library,
  frontmost,
  makeWindow,
  windowReducer,
  titleFor,
  findTheme,
  type Theme,
  type Screen,
  type WindowState,
} from "./model";

const Terminal = lazy(() =>
  import("./terminal").then((m) => ({ default: m.Terminal })),
);
const wallpaper = <Landscape />;
const destinations: Record<string, Screen> = {
  "#work": "projects",
  "#experience": "experience",
  "#stack": "skills",
  "#about": "home",
  "#contact": "contact",
  ...Object.fromEntries(
    library.map((project, index) => ["#" + project.slug, index]),
  ),
};

function DelhiClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="os-clock">
      <span aria-hidden="true">◷</span> Delhi {time}
    </span>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="os-tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Contents({
  page,
  open,
  resumeUrl,
  siteUrl,
}: {
  page: Screen;
  open: (p: Screen) => void;
  resumeUrl: string;
  siteUrl: string;
}) {
  const [copied, setCopied] = useState("");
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
          ← All projects
        </button>
        <h1>{project.title}</h1>
        <p className="os-meta">
          {project.eyebrow} · {project.period}
        </p>
        <p>{project.description}</p>
        <div className="os-actions">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href.startsWith("/") ? siteUrl + link.href : link.href}
              rel="noreferrer"
              target="_blank"
            >
              {link.label} ↗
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
    case "home":
      return (
        <>
          <div className="os-wave" aria-hidden="true">
            👋
          </div>
          <h1 aria-label="Hi, I’m Yash Bagga.">Hi, I’m Yash.</h1>
          <p className="os-lead">
            I’m a backend engineer in Delhi. I build APIs and background jobs
            with Go and PostgreSQL.
          </p>
          <div className="os-actions">
            <button onClick={() => open("projects")}>
              Explore projects <span>→</span>
            </button>
            <a download="Yash_Bagga_Resume.pdf" href={resumeUrl}>
              Résumé <span>↓</span>
            </a>
          </div>
        </>
      );
    case "projects":
      return (
        <>
          <h1>Projects</h1>
          <div className="os-index">
            {library.map((project, i) => (
              <button key={project.slug} onClick={() => open(i)}>
                <Folder index={i} />
                <span>
                  <b>{project.title}</b>
                  <small>{project.eyebrow}</small>
                </span>
                →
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
                <summary>What I built</summary>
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
            <a href={`mailto:${profile.email}`}>Write an email ↗</a>
            <button onClick={copy}>Copy email</button>
          </div>
          <div aria-live="polite">{copied}</div>
          <div className="os-social">
            {Object.entries(profile.socialLinks).map(([key, href], i) => (
              <a href={href} key={key} target="_blank" rel="noreferrer">
                {["GitHub", "LinkedIn", "LeetCode"][i]} ↗
              </a>
            ))}
          </div>
        </>
      );
  }
}

function Icon({ page }: { page: Screen }) {
  if (page === "themes" || page === "terminal")
    return <ToolIcon terminal={page === "terminal"} />;
  return typeof page === "number" || page === "projects" ? (
    <Folder index={typeof page === "number" ? page : 0} />
  ) : (
    <Doc />
  );
}

function DesktopWindow({
  win,
  active,
  slot,
  raise,
  hide,
  zoom,
  children,
}: {
  win: WindowState;
  active: boolean;
  slot: number;
  raise: () => void;
  hide: (close: boolean) => void;
  zoom: () => void;
  children: ReactNode;
}) {
  const { large, page, minimized } = win;
  const [offset] = useState(() => ({
    x: [0, 140, -150, 56, -64][slot % 5],
    y: [0, -52, 54, 32, -36][slot % 5],
  }));
  const drag = useRef<{ x: number; y: number } | null>(null);
  function start(e: PointerEvent<HTMLDivElement>) {
    if (
      large ||
      e.button !== 0 ||
      (e.target as Element).closest("button") ||
      !matchMedia("(min-width: 761px)").matches
    )
      return;
    const box = e.currentTarget.parentElement!;
    const rect = box.getBoundingClientRect(),
      area = box.parentElement!.getBoundingClientRect();
    drag.current = {
      x: e.clientX - (rect.left + rect.width / 2 - area.left - area.width / 2),
      y: e.clientY - (rect.top + rect.height / 2 - area.top - area.height / 2),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const box = e.currentTarget.parentElement!;
    box.style.setProperty("--dx", e.clientX - drag.current.x + "px");
    box.style.setProperty("--dy", e.clientY - drag.current.y + "px");
  }
  return (
    <section
      className={`os-window${large ? " os-large" : ""}`}
      id={"win-" + page}
      aria-label={titleFor(page)}
      data-active={active}
      hidden={minimized}
      style={
        {
          zIndex: win.z,
          "--dx": offset.x + "px",
          "--dy": offset.y + "px",
        } as CSSProperties
      }
      onPointerDownCapture={raise}
      onFocusCapture={raise}
    >
      <div
        className="os-bar"
        onPointerDown={start}
        onPointerMove={move}
        onLostPointerCapture={() => (drag.current = null)}
        onDoubleClick={(e) => {
          if (!(e.target as Element).closest("button")) zoom();
        }}
      >
        <Icon page={page} />
        <strong>{titleFor(page)}</strong>
        <button aria-label="Minimize" onClick={() => hide(false)}>
          −
        </button>
        <button aria-label={large ? "Restore size" : "Maximize"} onClick={zoom}>
          {large ? "❐" : "□"}
        </button>
        <button aria-label="Close" onClick={() => hide(true)}>
          ×
        </button>
      </div>
      <div
        className={`os-content${page === "home" ? " os-intro" : page === "terminal" ? " os-shell" : ""}`}
        tabIndex={-1}
      >
        {children}
      </div>
    </section>
  );
}

const themeKey = "yash-os-theme";
export function Desktop({
  resumeUrl = siteConfig.resumeUrl,
  siteUrl = "",
}: {
  resumeUrl?: string;
  siteUrl?: string;
}) {
  const [windows, dispatch] = useReducer(windowReducer, [
    makeWindow("home", 1),
  ]);
  const active = frontmost(windows);
  const [theme, setTheme] = useState<Theme>("Meadow");
  const [boot, setBoot] = useState(true);
  const done = useCallback(() => {
    setBoot(false);
    try {
      sessionStorage.setItem("yash-os-started", "1");
    } catch {
      /* Storage is optional. */
    }
  }, []);
  const home = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    try {
      const saved = findTheme(localStorage.getItem(themeKey) ?? "");
      if (saved) {
        const frame = requestAnimationFrame(() => setTheme(saved));
        return () => cancelAnimationFrame(frame);
      }
    } catch {
      /* Private browsing can disable storage. */
    }
  }, []);
  useEffect(() => {
    function navigate() {
      const page = destinations[location.hash];
      if (page !== undefined) {
        dispatch({ type: "open", page });
        done();
      }
    }
    const frame = requestAnimationFrame(() => {
      navigate();
      try {
        if (sessionStorage.getItem("yash-os-started")) done();
      } catch {
        /* Storage is optional. */
      }
    });
    window.addEventListener("hashchange", navigate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", navigate);
    };
  }, [done]);
  function choose(name: Theme) {
    setTheme(name);
    try {
      localStorage.setItem(themeKey, name);
    } catch {
      /* Keep this session's choice. */
    }
  }
  function focus(page: Screen | undefined) {
    requestAnimationFrame(() => {
      if (page === undefined) {
        home.current?.focus({ preventScroll: true });
        return;
      }
      const win = document.getElementById("win-" + page);
      win
        ?.querySelector<HTMLElement>(
          page === "terminal" ? "input" : ".os-content",
        )
        ?.focus({ preventScroll: true });
    });
  }
  function open(page: Screen) {
    dispatch({ type: "open", page });
    focus(page);
  }
  function hide(page: Screen, close: boolean) {
    dispatch({ type: close ? "close" : "minimize", page });
    focus(frontmost(windows.filter((w) => w.page !== page)));
  }
  useEffect(() => {
    if (boot) return;
    const task = document.querySelector<HTMLElement>(
      ".os-tasks [aria-pressed=true]",
    );
    task?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active, boot]);
  return (
    <main
      id="main-content"
      className="yash-os"
      data-theme={theme}
      onKeyDown={(e) => {
        if (boot) return;
        if (e.key === "Escape" && active !== undefined) {
          if (windows.find((w) => w.page === active)?.large)
            dispatch({ type: "zoom", page: active });
          else hide(active, false);
        }
      }}
    >
      {boot && <Startup done={done} />}
      <nav className="os-menu" aria-label="Desktop" inert={boot}>
        <button className="os-brand" ref={home} onClick={() => open("home")}>
          <Mark />
          Yash OS
        </button>
        {(["projects", "experience", "skills", "contact"] as const).map(
          (key) => (
            <button
              key={key}
              onClick={() => open(key)}
              aria-current={active === key ? "page" : undefined}
            >
              {files[key].split(".")[0]}
            </button>
          ),
        )}
        <DelhiClock />
        <div className="os-mobile-tools">
          {(["terminal", "themes"] as const).map((key) => (
            <button key={key} onClick={() => open(key)}>
              <Icon page={key} />
              {files[key]}
            </button>
          ))}
        </div>
      </nav>
      <div className="os-scene" inert={boot}>
        {wallpaper}
        <nav className="os-shortcuts" aria-label="Project folders">
          {library.map((p, i) => (
            <button
              key={p.slug}
              aria-pressed={active === i}
              onClick={() => open(i)}
            >
              <Folder index={i} />
              <span>{p.title}</span>
            </button>
          ))}
        </nav>
        <div className="os-area">
          {windows.map((win, slot) => {
            const { page } = win;
            return (
              <DesktopWindow
                key={page}
                win={win}
                slot={slot}
                active={active === page}
                raise={() => {
                  if (active !== page) dispatch({ type: "raise", page });
                }}
                hide={(close) => hide(page, close)}
                zoom={() => dispatch({ type: "zoom", page })}
              >
                {page === "terminal" ? (
                  <Suspense
                    fallback={<span role="status">Opening terminal…</span>}
                  >
                    <Terminal
                      theme={theme}
                      choose={choose}
                      open={open}
                      close={() => hide(page, true)}
                      resumeUrl={resumeUrl}
                    />
                  </Suspense>
                ) : page === "themes" ? (
                  <Personalize
                    theme={theme}
                    choose={choose}
                    replay={() => setBoot(true)}
                  />
                ) : (
                  <Contents
                    page={page}
                    open={open}
                    resumeUrl={resumeUrl}
                    siteUrl={siteUrl}
                  />
                )}
              </DesktopWindow>
            );
          })}
        </div>
        <nav className="os-shortcuts os-tools" aria-label="Desktop tools">
          {(["terminal", "themes"] as const).map((key) => (
            <button
              key={key}
              aria-pressed={active === key}
              onClick={() => open(key)}
            >
              <Icon page={key} />
              <span>{files[key]}</span>
            </button>
          ))}
        </nav>
      </div>
      <div className="os-taskbar" inert={boot}>
        <button className="os-start" onClick={() => open("home")}>
          <Mark /> Home
        </button>
        <nav className="os-tasks" aria-label="Open windows">
          {windows.map(({ page, minimized }) => (
            <button
              key={page}
              className="os-task"
              aria-label={`${page === active ? "Minimize" : minimized ? "Restore" : "Switch to"} ${titleFor(page)}`}
              aria-controls={"win-" + page}
              aria-pressed={page === active}
              onClick={() => (page === active ? hide(page, false) : open(page))}
            >
              <Icon page={page} />
              <span>{titleFor(page)}</span>
            </button>
          ))}
        </nav>
        <div className="os-tray">
          <a href={profile.socialLinks.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a
            href={profile.socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email Yash">
            <svg
              width="24"
              height="20"
              viewBox="0 0 24 20"
              fill="#ffdb83"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="1" y="2" width="22" height="16" rx="2" />
              <path d="M2 3L12 11 22 3" />
            </svg>
          </a>
        </div>
      </div>
    </main>
  );
}
