"use client";
import {
  MacBackground,
  MacFolder,
  StartMenu,
  Sidebar,
  Dock,
  MacTop,
  ModeSwitch,
} from "./shell";
import { Glyph } from "@/components/ui/glyph";

import { profile } from "@/data/profile";
import { siteConfig } from "@/config/site";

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

import { Personalize, Portrait, Startup, ToolIcon } from "./personalize";
import {
  files,
  findTheme,
  library,
  frontmost,
  makeWindow,
  windowReducer,
  titleFor,
  type Theme,
  type Screen,
  type WindowState,
} from "./model";

const Documents = lazy(() => import("./documents"));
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
      <Glyph name="clock" size={17} /> Delhi {time}
    </span>
  );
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

// Draw the circle and its mark in a single coordinate system centered at (7, 7).
const trafficLights = {
  close: {
    fill: "#ff5f57",
    stroke: "#821e19",
    path: "M4.35 4.35 9.65 9.65 M9.65 4.35 4.35 9.65",
  },
  minimize: { fill: "#febc2e", stroke: "#704500", path: "M3.85 7 H10.15" },
  zoom: {
    fill: "#28c840",
    stroke: "#075b20",
    path: "M7.9 3.9 H10.1 V6.1 M10.1 3.9 7.9 6.1 M6.1 10.1 H3.9 V7.9 M3.9 10.1 6.1 7.9",
  },
  restore: {
    fill: "#28c840",
    stroke: "#075b20",
    path: "M8 3.65 V6 H10.35 M8 6 10.45 3.55 M6 10.35 V8 H3.65 M6 8 3.55 10.45",
  },
};
function TrafficLight({ action }: { action: keyof typeof trafficLights }) {
  const { fill, stroke, path } = trafficLights[action];
  return (
    <svg
      className="traffic-light"
      viewBox="0 0 14 14"
      width="14"
      height="14"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="7"
        cy="7"
        r="6.75"
        fill={fill}
        stroke="#00000020"
        strokeWidth=".5"
      />
      <path
        d={path}
        fill="none"
        stroke={stroke}
        strokeWidth={action === "zoom" || action === "restore" ? 1.12 : 1.32}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DesktopWindow({
  isStudy,
  mac,
  win,
  open,
  resumeUrl,
  active,
  slot,
  raise,
  hide,
  zoom,
  children,
}: {
  isStudy: boolean;
  mac: boolean;
  open: (p: Screen) => void;
  resumeUrl: string;
  win: WindowState;
  active: boolean;
  slot: number;
  raise: () => void;
  hide: (close: boolean) => void;
  zoom: () => void;
  children: ReactNode;
}) {
  const { large, page, minimized } = win;
  const title = isStudy ? titleFor(page) + " — Case study" : titleFor(page);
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
      aria-label={title}
      data-active={active}
      data-page={
        isStudy ? "study" : typeof page === "number" ? "project" : page
      }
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
        tabIndex={-1}
        onPointerDown={start}
        onPointerMove={move}
        onLostPointerCapture={() => (drag.current = null)}
        onDoubleClick={(e) => {
          if (!(e.target as Element).closest("button")) {
            e.currentTarget.focus({ preventScroll: true });
            zoom();
          }
        }}
      >
        <Icon page={page} />
        <strong>
          {mac
            ? page === "home"
              ? "About Me"
              : titleFor(page).replace(".txt", "")
            : titleFor(page)}
          {isStudy && <span className="study-suffix"> — Case study</span>}
        </strong>
        <div
          className="window-buttons"
          role="group"
          aria-label="Window controls"
        >
          {(mac
            ? (["close", "minimize", "zoom"] as const)
            : (["minimize", "zoom", "close"] as const)
          ).map((action) => {
            const name =
              action === "zoom"
                ? large
                  ? "Restore size"
                  : "Maximize"
                : action === "close"
                  ? "Close"
                  : "Minimize";
            const shape =
              action === "close"
                ? "M5 5L15 15M5 15L15 5"
                : action === "minimize"
                  ? "M4 10H16"
                  : large
                    ? "M4 7H13V16H4ZM7 7V4H16V13H13"
                    : "M5 5H15V15H5Z";
            return (
              <button
                key={action}
                data-action={action}
                aria-label={name}
                title={name}
                onClick={
                  action === "zoom" ? zoom : () => hide(action === "close")
                }
              >
                {mac ? (
                  <TrafficLight
                    action={action === "zoom" && large ? "restore" : action}
                  />
                ) : (
                  <svg
                    viewBox="0 0 20 20"
                    width={20}
                    height={20}
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={shape} />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
      {mac && page === "home" && <Sidebar open={open} resumeUrl={resumeUrl} />}
      <div
        className={`os-content${page === "home" ? " os-intro" : page === "terminal" ? " os-shell" : ""}`}
        tabIndex={page === "skills" ? 0 : -1}
      >
        {children}
      </div>
    </section>
  );
}

const modeKey = "yash-os-layout";
const themeKey = "yash-os-theme";
export function Desktop({
  resumeUrl = siteConfig.resumeUrl,
  study,
  siteUrl = "",
}: {
  resumeUrl?: string;
  study?: { slug: string; content: ReactNode };
  siteUrl?: string;
}) {
  const studyPage = study
    ? library.findIndex((p) => p.slug === study.slug)
    : -1;
  const [windows, dispatch] = useReducer(windowReducer, [
    makeWindow(studyPage >= 0 ? studyPage : "home", 1),
  ]);
  const active = frontmost(windows);
  const [theme, setTheme] = useState<Theme>("Meadow");
  const [boot, setBoot] = useState(false);
  const [mac, setMac] = useState(true);
  const [menu, setMenu] = useState(false);
  function swap() {
    setMac(!mac);
    setMenu(false);
    try {
      localStorage.setItem(modeKey, mac ? "retro" : "mac");
    } catch {
      /* Storage may be disabled. */
    }
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLButtonElement>(".swap")
        ?.focus({ preventScroll: true }),
    );
  }
  useEffect(() => {
    if (!menu) return;
    function outside(e: globalThis.PointerEvent) {
      if (
        e.target instanceof Element &&
        !e.target.closest(".start-panel,.os-start,.fruit")
      )
        setMenu(false);
    }
    const menuEl = document.getElementById("start-menu");
    if (menuEl && document.activeElement?.matches(".fruit,.os-start"))
      menuEl.querySelector("button")?.focus({ preventScroll: true });
    function handleMenu(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setMenu(false);
        document
          .querySelector<HTMLButtonElement>(".fruit,.os-start")
          ?.focus({ preventScroll: true });
      }
      if (!["ArrowUp", "ArrowDown", "Home", "End", "Tab"].includes(e.key))
        return;
      const list = Array.from(
        menuEl?.querySelectorAll<HTMLElement>("button,a") || [],
      );
      if (!list.length) return;
      const idx = list.indexOf(document.activeElement as HTMLElement);
      const step = e.key === "ArrowUp" || e.shiftKey ? -1 : 1;
      const target =
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? list.length - 1
            : (idx + step + list.length) % list.length;
      e.preventDefault();
      list[target]?.focus();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", handleMenu, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", handleMenu, true);
    };
  }, [menu]);

  const done = useCallback(() => setBoot(false), []);
  const home = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function navigate() {
      if (location.hash === "#start") {
        setMac(false);
        setMenu(true);
        return;
      }
      const page = destinations[location.hash];
      if (page !== undefined) {
        dispatch({ type: "open", page });
        done();
      }
    }
    const frame = requestAnimationFrame(() => {
      try {
        setMac(localStorage.getItem(modeKey) !== "retro");
        const saved = findTheme(localStorage.getItem(themeKey) ?? "");
        if (saved) setTheme(saved);
      } catch {
        /* Storage is optional. */
      }
      navigate();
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
      /* Storage is optional. */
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
          page === "terminal"
            ? "input"
            : page === studyPage
              ? ".study-pane"
              : ".os-content",
        )
        ?.focus({ preventScroll: true });
    });
  }
  function open(page: Screen) {
    setMenu(false);
    dispatch({ type: "open", page });
    focus(page);
  }
  function hide(page: Screen, close: boolean) {
    if (close && page === studyPage && windows.length === 1) {
      window.location.assign("/#work");
      return;
    }
    dispatch({ type: close ? "close" : "minimize", page });
    focus(frontmost(windows.filter((w) => w.page !== page)));
  }
  useEffect(() => {
    if (boot) return;
    const task = document.querySelector<HTMLElement>(
      ".os-tasks [aria-pressed=true], .dock [aria-pressed=true]",
    );
    const strip = task?.parentElement;
    if (
      strip &&
      task &&
      task.offsetWidth &&
      strip.scrollWidth > strip.clientWidth
    ) {
      const right = task.offsetLeft + task.offsetWidth - strip.clientWidth;
      strip.scrollLeft = Math.max(
        right + 6,
        Math.min(strip.scrollLeft, task.offsetLeft - 6),
      );
    }
  }, [active, boot, mac]);
  return (
    <main
      id="main-content"
      className={mac ? "yash-os mac" : "yash-os retro"}
      data-menu={menu}
      data-theme={theme}
      onKeyDown={(e) => {
        if (boot) return;
        if (e.key === "Escape" && menu) {
          setMenu(false);
          document
            .querySelector<HTMLButtonElement>(".fruit,.os-start")
            ?.focus();
          return;
        }
        if (e.key === "Escape" && active !== undefined) {
          if (windows.find((w) => w.page === active)?.large)
            dispatch({ type: "zoom", page: active });
          else hide(active, false);
        }
      }}
    >
      {boot && <Startup done={done} />}
      {mac && <MacBackground />}
      {menu && (
        <StartMenu
          mac={mac}
          open={open}
          resumeUrl={resumeUrl}
          exit={() => setMenu(false)}
        />
      )}
      {mac ? (
        <MacTop
          boot={boot}
          open={open}
          setMenu={setMenu}
          menu={menu}
          home={home}
          swap={swap}
        />
      ) : (
        <nav className="os-menu" aria-label="Desktop" inert={boot}>
          <button
            className="os-brand"
            aria-label="Yash OS home"
            ref={home}
            onClick={() => open("home")}
          >
            <Mark />
            <span>Yash OS</span>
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
          <ModeSwitch mac={mac} swap={swap} />
          <div className="os-mobile-tools">
            {(["terminal", "themes"] as const).map((key) => (
              <button
                key={key}
                aria-label={files[key]}
                title={files[key]}
                onClick={() => open(key)}
              >
                <Icon page={key} />
                {files[key]}
              </button>
            ))}
          </div>
        </nav>
      )}
      <div className="os-scene" inert={boot}>
        {!mac && wallpaper}
        <nav className="os-shortcuts" aria-label="Project folders">
          {library.map((p, i) => (
            <button
              key={p.slug}
              aria-pressed={active === i}
              onClick={() => open(i)}
            >
              {mac ? <MacFolder /> : <Folder index={i} />}
              <span>{p.title}</span>
            </button>
          ))}
        </nav>
        <div className="os-area" inert={menu}>
          {windows.map((win, slot) => {
            const { page } = win;
            return (
              <DesktopWindow
                isStudy={page === studyPage}
                mac={mac}
                open={open}
                resumeUrl={resumeUrl}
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
                {page === studyPage && study ? (
                  study.content
                ) : page === "terminal" ? (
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
                ) : page === "home" ? (
                  <>
                    <Portrait />
                    {mac ? (
                      <>
                        <h1>Yash Bagga</h1>
                        <div className="mac-role">
                          Backend Engineer <span>·</span> Delhi, India
                        </div>
                        <p className="os-lead">
                          I build APIs and background jobs with Go and
                          PostgreSQL.
                        </p>
                      </>
                    ) : (
                      <>
                        <h1 aria-label="Hi, I’m Yash Bagga.">Hi, I’m Yash.</h1>
                        <p className="os-lead">
                          I’m a backend engineer in Delhi. I build APIs and
                          background jobs with Go and PostgreSQL.
                        </p>
                      </>
                    )}
                    <div className="os-actions">
                      <button onClick={() => open("projects")}>
                        <span className="cta-text">Explore projects</span>{" "}
                        <Glyph name="right" size={18} />
                      </button>
                      <a download="Yash_Bagga_Resume.pdf" href={resumeUrl}>
                        <Glyph name="download" size={17} />
                        Résumé
                      </a>
                    </div>
                  </>
                ) : (
                  <Suspense
                    fallback={
                      <span role="status">Opening {titleFor(page)}…</span>
                    }
                  >
                    <Documents
                      mac={mac}
                      page={page}
                      open={open}
                      siteUrl={siteUrl}
                    />
                  </Suspense>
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
      {mac ? (
        <Dock
          boot={boot}
          open={open}
          windows={windows}
          active={active}
          resumeUrl={resumeUrl}
          hide={hide}
        />
      ) : (
        <div className="os-taskbar" inert={boot}>
          <button
            className="os-start"
            aria-label="Start"
            aria-controls={menu ? "start-menu" : undefined}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            <svg width="20" height="20" viewBox="0 0 22 22" fill="currentColor">
              <path d="M1 1h9v9H1zm11 0h9v9h-9zM1 12h9v9H1zm11 0h9v9h-9z" />
            </svg>{" "}
            Start
          </button>
          <nav className="os-tasks" aria-label="Open windows">
            {windows.map(({ page, minimized }) => (
              <button
                key={page}
                className="os-task"
                title={titleFor(page)}
                aria-label={`${page === active ? "Minimize" : minimized ? "Restore" : "Switch to"} ${titleFor(page)}`}
                aria-controls={"win-" + page}
                aria-pressed={page === active}
                onClick={() =>
                  page === active ? hide(page, false) : open(page)
                }
              >
                <Icon page={page} />
                <span>{titleFor(page)}</span>
              </button>
            ))}
          </nav>
          <div className="os-tray">
            <a
              href={profile.socialLinks.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <Glyph name="link" size={15} />
            </a>
            <a
              href={profile.socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <Glyph name="link" size={15} />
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
      )}
    </main>
  );
}
