import { useState, useEffect } from "react";
import { profile } from "@/data/profile";
import { files, titleFor } from "./model";
import { Portrait } from "./personalize";

import { Glyph } from "@/components/ui/glyph";
import type { CSSProperties, RefObject } from "react";
import type { Screen, WindowState } from "./model";
type Open = (page: Screen) => void;
type Navigation = { open: Open; resumeUrl: string };
type SwitchProps = { mac: boolean; swap: () => void };
export function ModeSwitch({ mac, swap }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={mac}
      className="swap"
      aria-label="macOS layout"
      title={mac ? "Switch to Yash OS" : "Switch to macOS"}
      onClick={swap}
    >
      <span aria-hidden="true">Yash OS</span>
      <i aria-hidden="true" />
      <span aria-hidden="true">macOS</span>
    </button>
  );
}
const labels = {
  ...files,
  home: "About Me",
  contact: "Contact",
  skills: "Skills",
  experience: "Experience",
  themes: "Appearance",
};
const pages = [
  "home",
  "projects",
  "experience",
  "skills",
  "contact",
  "terminal",
  "themes",
] as const;
export function MacFolder() {
  return (
    <span className="mac-folder" aria-hidden>
      <i />
    </span>
  );
}
export function MacBackground() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className="ventura"
    >
      <defs>
        {[
          ["sky", "#401acc", "#604cf1", "#c58cfb", "#ffd5db"],
          ["glow", "#ff785a", "#ff3c57", "#fa518d", "#501d9e"],
          ["peach", "#fff4cc", "#ffa153", "#f85015", "#ec2554"],
          ["violet", "#221168", "#6940ff", "#a77eff", "#ffbec3"],
          ["dark", "#211278", "#301ad1", "#7838ef", "#8d84ff"],
          ["ice", "#c7f8fe", "#52c4ff", "#6292ff", "#3e19b5"],
          ["sea", "#073bd2", "#1220b8", "#1e0e68", "#15146d"],
          ["wave", "#a9ecff", "#54aeff", "#1171fc", "#1b29d2"],
        ].map(([id, ...stops], i) => (
          <linearGradient
            id={id}
            x1={i % 2 ? "0%" : "20%"}
            y1="0%"
            x2={i % 2 ? "90%" : "70%"}
            y2="100%"
            key={id}
          >
            {stops.map((stopColor, j) => (
              <stop key={j} offset={j / 3} stopColor={stopColor} />
            ))}
          </linearGradient>
        ))}
        <radialGradient id="sun" cx=".7" cy=".1" r=".8">
          <stop stopColor="#fff4dc" />
          <stop offset=".45" stopColor="#ffb176" />
          <stop offset="1" stopColor="#fc3766" />
        </radialGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0H1600V1000H0Z" />
      <path
        fill="url(#sun)"
        d="M0 0H1530C1470 250 1190 264 1060 468S214 620 0 790Z"
      />
      <path
        fill="url(#glow)"
        d="M0 0H570C760 50 951 316 1264 235Q865 750 0 764Z"
      />
      <path
        fill="url(#peach)"
        d="M0 0H180C460 468 802 404 1030 397Q690 650 0 776Z"
      />
      <path
        fill="url(#violet)"
        d="M0 142C258 260 264 551 671 529C1170 505 1292 13 1600 0V1000H0Z"
      />
      <path
        fill="url(#dark)"
        d="M1600 87C1246 111 1348 553 713 643C376 691 224 326 0 388V1000H1600Z"
      />
      <path
        fill="url(#ice)"
        d="M0 464C291 466 398 822 834 713S1299 195 1600 237V1000H0Z"
      />
      <path
        fill="url(#sea)"
        d="M0 510C391 524 484 993 1085 696C1297 590 1420 286 1600 291V1000H0Z"
      />
      <path
        fill="url(#wave)"
        d="M0 584C279 649 363 935 839 897C1210 863 1440 593 1600 474V1000H0Z"
      />
      <path fill="url(#sea)" d="M0 782Q577 1265 1600 687V1000H0Z" />
    </svg>
  );
}
export function StartMenu({
  open,
  resumeUrl,
  mac,
  exit,
}: Navigation & { mac: boolean; exit: () => void }) {
  return (
    <nav className="start-panel" aria-label="Start menu" id="start-menu">
      <button className="owner" onClick={() => open("home")}>
        <Portrait />
        <span>
          <b>Yash Bagga</b>
          <small>Backend Engineer · Delhi</small>
        </span>
      </button>
      <div className="start-items">
        {pages.slice(0, 5).map((k) => (
          <button key={k} onClick={() => open(k)}>
            <Glyph name={k} />
            {k === "home"
              ? mac
                ? "About This Mac"
                : "About this PC"
              : labels[k]}
          </button>
        ))}
        <a href={resumeUrl} download="Yash_Bagga_Resume.pdf" onClick={exit}>
          <Glyph name="resume" />
          Résumé
          <Glyph name="download" size={15} />
        </a>
      </div>
      <div className="start-tools">
        {pages.slice(-2).map((k) => (
          <button key={k} onClick={() => open(k)}>
            <Glyph name={k} />
            {files[k]}
          </button>
        ))}
      </div>
    </nav>
  );
}
export function Sidebar({ open, resumeUrl }: Navigation) {
  return (
    <aside className="finder-sidebar">
      <b>Favorites</b>
      {pages.slice(0, 5).map((k) => (
        <button
          key={k}
          onClick={() => open(k)}
          aria-current={k === "home" ? "page" : undefined}
        >
          <Glyph name={k} />
          {labels[k]}
        </button>
      ))}
      <a href={resumeUrl} download="Yash_Bagga_Resume.pdf">
        <Glyph name="resume" />
        Résumé
      </a>
      <b>Links</b>
      {Object.entries(profile.socialLinks).map(([key, href], i) => (
        <a href={href} key={key} target="_blank" rel="noreferrer">
          <Glyph name="link" size={16} />
          {["GitHub", "LinkedIn", "LeetCode"][i]}
        </a>
      ))}
    </aside>
  );
}
function AppIcon({ k }: { k: Screen | "resume" }) {
  if (k === "projects" || typeof k === "number") return <MacFolder />;
  return (
    <span className={"app-tile app-" + k} aria-hidden>
      {k === "home" ? (
        <svg viewBox="0 0 60 60">
          <path d="M35 0Q24 15 24 34H34Q34 51 40 60H60V0Z" fill="#ebf6ff" />
          <path
            d="M15 14v7M45 14v7M12 37q16 12 36 0"
            stroke="#15315a"
            fill="none"
            strokeLinecap="round"
            strokeWidth="2.7"
          />
        </svg>
      ) : k === "themes" ? (
        <span className="color-wheel" />
      ) : k === "terminal" ? (
        <Glyph name="prompt" size="72%" />
      ) : k === "skills" ? (
        <Glyph name="skills" size="70%" />
      ) : k === "resume" ? (
        <svg viewBox="0 0 44 56" aria-hidden="true">
          <path
            d="M8 9H36M8 15H36M8 21H36M8 27H26"
            stroke="#a1a8ba"
            strokeWidth="2.3"
          />
          <rect x="4" y="32" width="36" height="19" rx="4" fill="#f34849" />
          <text
            x="22"
            y="42"
            textAnchor="middle"
            dominantBaseline="central"
            fill="white"
            fontFamily="Arial"
            fontSize="12"
            fontWeight="bold"
          >
            PDF
          </text>
        </svg>
      ) : (
        <Glyph name={k} size="72%" />
      )}
    </span>
  );
}
export function Dock({
  open,
  windows,
  active,
  resumeUrl,
  hide,
  boot,
}: Navigation & {
  windows: WindowState[];
  active: Screen | undefined;
  hide: (page: Screen, close: boolean) => void;
  boot: boolean;
}) {
  const icons: (Screen | "resume")[] = [
    ...pages,
    "resume",
    ...windows.map((w) => w.page).filter((page) => typeof page === "number"),
  ];
  return (
    <nav
      className="dock"
      aria-label="Dock"
      inert={boot}
      style={{ "--slots": icons.length } as CSSProperties}
    >
      {icons.map((k) => {
        const name =
          k === "resume"
            ? "Résumé"
            : typeof k === "number"
              ? titleFor(k)
              : labels[k];
        const content = (
          <>
            <AppIcon k={k} />
            <span className="dock-tip">{name}</span>
          </>
        );
        return k === "resume" ? (
          <a
            key={k}
            aria-label="PDF Résumé"
            download="Yash_Bagga_Resume.pdf"
            href={resumeUrl}
          >
            {content}
          </a>
        ) : (
          <button
            key={k}
            className={typeof k === "number" ? "dock-project" : undefined}
            data-running={windows.some((w) => w.page === k)}
            aria-label={name}
            aria-pressed={active === k}
            onClick={() => (active === k ? hide(k, false) : open(k))}
          >
            {content}
          </button>
        );
      })}
    </nav>
  );
}
export function MacTop({
  open,
  setMenu,
  menu,
  swap,
  home,
  boot,
}: {
  open: Open;
  setMenu: (value: boolean) => void;
  menu: boolean;
  swap: () => void;
  home: RefObject<HTMLButtonElement | null>;
  boot: boolean;
}) {
  const [date, setDate] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setDate(new Date());
    const frame = requestAnimationFrame(tick);
    const timer = setInterval(tick, 10000);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, []);
  return (
    <nav className="menu-mac" inert={boot} aria-label="Desktop">
      <button
        className="fruit"
        aria-expanded={menu}
        aria-label="System menu"
        aria-controls={menu ? "start-menu" : undefined}
        ref={home}
        onClick={() => setMenu(!menu)}
      >
        <svg width="18" height="20" viewBox="0 0 24 26" fill="currentColor">
          <path d="M12 6Q12 1 18 0Q18 5 12 6M12 8Q17 5 21 9Q15 14 22 18Q19 26 15 24Q12 22 9 24Q4 26 2 16Q0 6 8 7Z" />
        </svg>
      </button>
      <button className="finder" onClick={() => open("home")}>
        Finder
      </button>
      {pages.slice(1, 5).map((k) => (
        <button className="mac-nav" key={k} onClick={() => open(k)}>
          {labels[k]}
        </button>
      ))}
      <div className="mac-status">
        <Glyph name="battery" size={23} />
        <Glyph name="wifi" />
        <button
          aria-label="Appearance"
          title="Appearance"
          onClick={() => open("themes")}
        >
          <Glyph name="settings" size={17} />
        </button>
        <time>
          <span>
            {date?.toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
            })}
          </span>
          <span>
            {date?.toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
        </time>
        <ModeSwitch mac={true} swap={swap} />
      </div>
    </nav>
  );
}
