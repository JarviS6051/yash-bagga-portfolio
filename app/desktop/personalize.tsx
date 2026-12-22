import { useEffect } from "react";
import { profile } from "@/data/profile";
import { themes, type ThemeControls } from "./model";

export function Portrait() {
  // Both windows share a single pre-sized WebP, with the name in adjacent text.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="os-portrait"
      src="/yash-bagga.webp"
      width={76}
      height={76}
      fetchPriority="high"
      alt=""
    />
  );
}

export function Startup({ done }: { done: () => void }) {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(done, reduced ? 0 : 800);
    const skip = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        done();
      }
    };
    window.addEventListener("keydown", skip);
    return () => {
      clearTimeout(id);
      window.removeEventListener("keydown", skip);
    };
  }, [done]);
  return (
    <div className="os-boot" role="dialog" aria-label="Starting Yash OS">
      <div className="os-splash">
        <Portrait />
        <strong>{profile.name}</strong>
        <div className="os-progress">
          <i />
        </div>
        <span>Starting Yash OS…</span>
      </div>
      <button onClick={done}>Skip intro ↵</button>
    </div>
  );
}

export function ToolIcon({ terminal }: { terminal: boolean }) {
  return (
    <svg viewBox="0 0 76 61" className="os-folder" aria-hidden="true">
      <rect x="5" y="8" width="69" height="51" rx="6" fill="#1f2032" />
      <rect
        x="2"
        y="4"
        width="69"
        height="51"
        rx="6"
        fill={terminal ? "#262640" : "#b9d7ff"}
        stroke="#1f2032"
        strokeWidth="2.6"
      />
      <path
        d="M3 16V10Q3 5 9 5H64Q70 5 70 11V16Z"
        fill={terminal ? "#beabf9" : "#fff5db"}
      />
      <path d="M4 17H70" stroke="#1f2032" strokeWidth="2.4" />
      <circle cx="11" cy="11" r="2" fill="#232036" />
      <circle cx="18" cy="11" r="2" fill="#232036" />
      {terminal ? (
        <path
          d="M17 26L28 35L17 44M35 44H50"
          fill="none"
          stroke="#b5f6c4"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      ) : (
        <>
          <circle cx="52" cy="29" r="7" fill="#ffdf63" />
          <path
            d="M4 36Q20 29 45 44L69 41V49Q69 53 63 53H9Q4 53 4 49Z"
            fill="#76b490"
          />
          <path d="M7 52Q52 35 69 37V48Q69 53 64 53H9Z" fill="#b4df71" />
        </>
      )}
    </svg>
  );
}

export function Personalize({
  theme,
  choose,
  replay,
}: ThemeControls & { replay: () => void }) {
  return (
    <>
      <h1>Desktop themes</h1>
      <div className="os-swatches">
        {themes.map((name) => (
          <button
            key={name}

            aria-pressed={theme === name}
            onClick={() => choose(name)}
          >
            <span className="os-landscape" data-swatch={name}>
              <i />
            </span>
            <strong>
              {name}
              {theme === name ? " ✓" : ""}
            </strong>
          </button>
        ))}
      </div>
      <button className="os-replay" onClick={replay}>
        ↻ Replay startup
      </button>
    </>
  );
}
