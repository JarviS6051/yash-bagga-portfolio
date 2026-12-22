import { projects } from "@/data/projects";

export const library = [...projects].sort((a, b) => a.order - b.order);
export const files = {
  home: "README.txt",
  projects: "Projects",
  experience: "Experience.txt",
  skills: "Skills.txt",
  contact: "Contact.txt",
  terminal: "Terminal",
  themes: "Themes",
};
export type Screen = keyof typeof files | number;
export const titleFor = (page: Screen) =>
  typeof page === "number" ? library[page].title : files[page];
export const themes = ["Meadow", "Sunset", "Midnight", "Glacier"] as const;
export type Theme = (typeof themes)[number];
export const findTheme = (name: string) =>
  themes.find((t) => t.toLowerCase() === name.toLowerCase());
export interface ThemeControls {
  theme: Theme;
  choose: (t: Theme) => void;
}

export type WindowState = {
  page: Screen;
  minimized: boolean;
  large: boolean;
  z: number;
};
export function makeWindow(page: Screen, z: number): WindowState {
  return { page, z, minimized: false, large: false };
}
export function frontmost(windows: WindowState[]) {
  return windows.filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0]?.page;
}
type Action = {
  type: "open" | "raise" | "minimize" | "close" | "zoom";
  page: Screen;
};
export function windowReducer(windows: WindowState[], { type, page }: Action) {
  const top = Math.max(0, ...windows.map((w) => w.z)) + 1;
  if (type === "close") return windows.filter((w) => w.page !== page);
  if (type === "open" && !windows.some((w) => w.page === page))
    return [...windows, makeWindow(page, top)];
  if (type === "raise" && frontmost(windows) === page) return windows;
  return windows.map((w) => {
    if (w.page !== page) return w;
    if (type === "minimize") return { ...w, minimized: true };
    return {
      ...w,
      minimized: false,
      z: top,
      large: type === "zoom" ? !w.large : w.large,
    };
  });
}
