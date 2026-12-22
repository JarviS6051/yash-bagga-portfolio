import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { experience } from "@/data/experience";
import {
  files,
  library,
  themes,
  findTheme,
  type Screen,
  type ThemeControls,
} from "./model";

const commands = [
  "help",
  "ls",
  "pwd",
  "cd",
  "cat",
  "whoami",
  "projects",
  "skills",
  "experience",
  "contact",
  "resume",
  "open",
  "theme",
  "history",
  "date",
  "echo",
  "clear",
  "exit",
];
const help = [
  "ls  ·  pwd  ·  cd projects  ·  cd ..",
  "cat README.txt  ·  cat repex",
  "whoami  ·  projects  ·  skills  ·  experience",
  "contact  ·  resume  ·  date  ·  echo <text>",
  "open <name>    Open a project or window",
  "theme <name>   Meadow, Sunset, Midnight, Glacier",
  "history  ·  clear  ·  exit",
  "↑ ↓ history   Tab complete   Ctrl+L clear",
].join("\n");

const shortcuts: Record<string, Screen> = {
  readme: "home",
  "readme.txt": "home",
  ...Object.fromEntries(Object.keys(files).map((k) => [k, k])),
  ...Object.fromEntries(library.map((p, i) => [p.slug, i])),
};
function target(path: string) {
  const name = path
    .replace(/^(?:~\/|\/home\/yash\/|\.\.?\/|\/)/, "")
    .replace(/^projects\/(?=.)/, "")
    .replace(/\/$/, "")
    .replace(/\.txt$/, "");
  return Object.hasOwn(shortcuts, name) ? shortcuts[name] : undefined;
}
type Entry = { prompt: string; input: string; result: ReactNode };
type Props = ThemeControls & {
  open: (page: Screen) => void;
  close: () => void;
  resumeUrl: string;
};
export function Terminal({ theme, choose, open, close, resumeUrl }: Props) {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const draft = useRef("");
  const field = useRef<HTMLInputElement>(null);
  const [folder, setFolder] = useState(false);
  const dir = folder ? "~/projects" : "~";
  const prompt = "yash@os " + dir + " $ ";
  const projectNames = library.map((p) => p.slug);
  const output = {
    home: profile.name + " · " + profile.role + "\n" + profile.headline,
    projects: library.map((p) => p.slug.padEnd(12) + p.eyebrow).join("\n"),
    skills: skillGroups
      .map((g) => g.title + " — " + g.skills.join(", "))
      .join("\n"),
    experience: experience
      .map((j) => j.employer + " · " + j.role + "\n" + j.period)
      .join("\n\n"),
    contact:
      profile.email +
      "\n" +
      profile.socialLinks.github +
      "\n" +
      profile.socialLinks.linkedin,
    terminal: help,
    themes: themes.join("  "),
  };
  useEffect(() => {
    if (field.current?.closest('[data-active="true"]'))
      field.current.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    const area = field.current?.closest(".os-content");
    if (area) area.scrollTop = area.scrollHeight;
  }, [entries]);
  function run(raw: string) {
    const text = raw.trim();
    if (!text) return;
    const [cmd, ...args] = text.toLowerCase().split(/\s+/);
    const arg = args.join(" ");
    const dest = target(arg);
    const log = [...history, text].slice(-100);
    setHistory(log);
    setCursor(log.length);
    setInput("");
    draft.current = "";
    let result: ReactNode;
    switch (cmd) {
      case "help":
        result = help;
        break;
      case "whoami":
        result = output.home;
        break;
      case "date":
        result =
          new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) +
          " IST";
        break;
      case "echo":
        result = text.slice(4).trimStart();
        break;
      case "history":
        result = log.map((c, i) => i + 1 + "  " + c).join("\n");
        break;
      case "clear":
        setEntries([]);
        return;
      case "exit":
        close();
        return;
      case "pwd":
        result = dir.replace("~", "/home/yash");
        break;
      case "ls": {
        const path = args.filter((a) => !a.startsWith("-"))[0] || ".";
        const here = path === "." ? folder : target(path) === "projects";
        result = here
          ? projectNames.join("  ")
          : [".", "~", "/", "..", "~/"].includes(path)
            ? "README.txt   projects/   skills.txt\nexperience.txt   contact.txt   resume.pdf"
            : "No directory named " + path;
        break;
      }
      case "cd":
        if (target(arg) === "projects") setFolder(true);
        else if (["", "..", "/", "~", "~/", "/home/yash"].includes(arg))
          setFolder(false);
        else if (arg !== ".")
          result = "Available directories: ~ and ~/projects";
        break;
      case "resume":
      case "cat":
      case "open":
        if (cmd === "resume" || ["resume", "resume.pdf"].includes(arg)) {
          result = (
            <a download="Yash_Bagga_Resume.pdf" href={resumeUrl}>
              Download résumé ↓
            </a>
          );
        } else if (dest === undefined) {
          result = "Try " + cmd + " repex or " + cmd + " readme";
        } else if (cmd === "open") {
          open(dest);
          result = "Opened " + arg;
        } else if (typeof dest === "number") {
          const p = library[dest];
          result = p.title + " — " + p.description + "\n" + p.stack.join(" · ");
        } else result = output[dest];
        break;
      case "theme": {
        const next = findTheme(arg);
        if (next) {
          choose(next);
          result = "Theme set to " + next;
        } else
          result =
            (arg ? "Unknown theme. " : "Current theme: " + theme + ". ") +
            themes.join(" / ");
        break;
      }
      case "projects":
      case "contact":
      case "experience":
      case "skills":
        result = output[cmd];
        break;
      default:
        result = "Unknown command. Type help to see portfolio commands.";
    }
    setEntries((old) => [...old, { prompt, input: text, result }].slice(-100));
  }
  function keydown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setEntries([]);
      return;
    }
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor === history.length) draft.current = input;
      const n = Math.min(
        history.length,
        Math.max(0, cursor + (e.key === "ArrowUp" ? -1 : 1)),
      );
      setCursor(n);
      setInput(history[n] ?? draft.current);
    }
    if (e.key === "Tab" && !e.shiftKey && input.trim()) {
      const [cmd, part] = input.toLowerCase().split(/\s+/);
      const choices =
        part === undefined
          ? commands
          : cmd === "theme"
            ? themes.map((t) => t.toLowerCase())
            : [...Object.keys(shortcuts), "resume.pdf"];
      const matches = choices.filter((c) => c.startsWith(part ?? cmd));
      if (matches.length === 1 && matches[0] !== (part ?? cmd)) {
        e.preventDefault();
        setInput((part === undefined ? "" : cmd + " ") + matches[0]);
      }
    }
  }
  return (
    <div
      className="os-console"
      onClick={() => {
        if (!window.getSelection()?.toString()) field.current?.focus();
      }}
    >
      <div className="os-shell-welcome">
        <b>Yash OS</b> / portfolio shell
      </div>
      <div className="os-quick">
        {["help", "ls", "open repex", "theme midnight"].map((c) => (
          <button key={c} onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>
      <div role="log" aria-label="Command output">
        {entries.map((r, i) => (
          <div className="os-entry" key={i}>
            <span>{r.prompt}</span>
            {r.input}
            {r.result != null && <div>{r.result}</div>}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
        }}
      >
        <label>
          <span>{prompt}</span>
          <input
            ref={field}
            aria-label="Portfolio command"
            value={input}
            onKeyDown={keydown}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            maxLength={350}
            enterKeyHint="go"
          />
        </label>
        <button aria-label="Run command" type="submit">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 5v9H4m5-5-5 5 5 5" />
          </svg>
        </button>
      </form>
    </div>
  );
}
