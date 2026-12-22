const glyphs = {
  copy: "M9 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2zM5 15H4a1 1 0 0 1-1-1V5q0-2 2-2h9q2 0 2 2v1",
  check: "M4 12l5 5L20 6",
  left: "M20 12H4m7-7-7 7 7 7",
  reload: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
  chevron: "M9 5l7 7-7 7",
  arrowdown: "M5 12l7 7 7-7M12 5v14",
  home: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1z",
  projects: "M2 7V5Q2 4 4 4h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V7M2 10h20",
  experience:
    "M9 7V5q0-2 2-2h2q2 0 2 2v2M4 7h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M2 12q10 4 20 0M12 13v3",
  skills: "M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18",
  contact: "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M3 7l9 7 9-7",
  themes:
    "M12 2a10 10 0 1 0 0 20h1q3 0 1-3t2-4h2c6 0 5-13-6-13M7 9v.5M12 6v.5M17 9v.5M6 14v.5",
  terminal:
    "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M6 8l4 4-4 4M13 16h4",
  resume: "M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h6",
  link: "M6 18L18 6M6 6h12v12",
  search: "M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0M15 15l6 6",
  wifi: "M2 9Q12 0 22 9M5 13Q12 6 19 13M8.5 16.5Q12 13 15.5 16.5M12 20v.1",
  battery:
    "M3 7h16q1 0 1 1v8q0 1-1 1H3q-1 0-1-1V8q0-1 1-1M23 11v2M5 10h11v4H5zM5 12h11",
  settings:
    "M5 3h14a4 4 0 0 1 0 8H5a4 4 0 0 1 0-8M5 14h14a4 4 0 0 1 0 8H5a4 4 0 0 1 0-8M6 6v2M18 17v2",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  location:
    "M20 10Q20 15 12 22Q4 15 4 10A8 8 0 1 1 20 10M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  right: "M4 12h16m-6-6 6 6-6 6",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  prompt: "M3 6l6 6-6 6M12 18h9",
  enter: "M20 5v9H4m5-5-5 5 5 5",
};
export function Glyph({
  name,
  size = 18,
}: {
  name: keyof typeof glyphs;
  size?: number | string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="ui-glyph"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "wifi" ? 2.5 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={glyphs[name]} />
    </svg>
  );
}
