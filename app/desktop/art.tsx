export function Landscape() {
  return (
    <svg
      className="os-hills"
      viewBox="0 0 1440 760"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="var(--land-0, #8bb6f7)" />
          <stop offset=".65" stopColor="var(--land-1, #c9ebff)" />
          <stop offset="1" stopColor="var(--land-2, #fff0bc)" />
        </linearGradient>
        <linearGradient id="field" x2=".15" y2="1">
          <stop stopColor="var(--land-3, #b2df82)" />
          <stop offset="1" stopColor="var(--land-4, #70b578)" />
        </linearGradient>
        <g id="cloud" fill="#fffffb" opacity=".78">
          <path d="M0 47Q2 26 33 29Q44 -4 83 2Q110 5 117 26Q136 15 154 32Q180 31 183 47Z" />
          <rect x="18" y="54" width="107" height="5" rx="3" />
          <rect x="135" y="54" width="28" height="5" rx="3" />
        </g>
        <path
          id="bird"
          d="M0 0Q10 -2 16 8Q21 -2 32 -3"
          fill="none"
          stroke="var(--land-13, #334c72)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g
          id="grass"
          fill="none"
          stroke="var(--land-14, #377e5c)"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path d="M0 0l-4 -6M4 0l3 -9M10 0l4 -4" />
        </g>
        <g id="flower" strokeWidth="7" strokeLinecap="round" stroke="#fffced">
          <path d="M0 -6v12M-6 0h12M-4 -4l8 8M-4 4l8 -8" />
          <circle r="4" fill="#ffbd34" stroke="none" />
        </g>
      </defs>
      <rect width="1440" height="760" fill="url(#sky)" />
      <g className="os-stars" fill="#fff7ca">
        {Array.from({ length: 75 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 313) % 1440}
            cy={(i * i * 71 + 33) % 452}
            r={i % 3 === 0 ? 2 : 1}
          />
        ))}
      </g>
      <g className="os-clouds">
        <use href="#cloud" transform="translate(58 121) scale(1.3)" />
        <use href="#cloud" transform="translate(400 54) scale(.58)" />
        <use href="#cloud" transform="translate(1246 85) scale(.86)" />
        <use href="#cloud" transform="translate(1148 306) scale(1.85)" />
        <use href="#cloud" transform="translate(258 355) scale(.58)" />
      </g>
      <use href="#bird" transform="translate(1098 124) scale(.9)" />
      <use href="#bird" transform="translate(1142 103) scale(.64)" />
      <use href="#bird" transform="translate(1150 152) scale(.5)" />
      <path
        d="M0 553Q300 368 660 560T1440 388V760H0Z"
        fill="var(--land-5, #83b4a0)"
      />
      <path
        d="M0 585Q390 516 640 594Q1170 341 1440 463V760H0Z"
        fill="var(--land-6, #619c78)"
      />
      <path
        d="M0 493Q333 421 866 637Q1202 628 1440 564V760H0Z"
        fill="url(#field)"
      />
      <path
        d="M0 519Q314 451 830 650Q318 481 0 554Z"
        fill="var(--land-7, #c4e896)"
      />
      <path
        d="M1440 481Q1251 474 938 589T183 760H1440Z"
        fill="var(--land-8, #93cc74)"
      />
      <path
        d="M1440 481Q1251 474 938 589T183 760H394Q714 711 996 604T1440 481Z"
        fill="var(--land-9, #aedd77)"
      />
      <path d="M0 650Q273 581 598 760H0Z" fill="var(--land-10, #5ca36a)" />
      <path
        d="M1440 601Q1199 576 890 760H1440Z"
        fill="var(--land-11, #64ac70)"
      />
      <path
        d="M1440 683Q1267 642 1057 760H1440Z"
        fill="var(--land-12, #448f68)"
      />
      {[
        [40, 702],
        [202, 655],
        [382, 729],
        [302, 556],
        [599, 727],
        [779, 680],
        [934, 639],
        [1060, 714],
        [1210, 560],
        [1320, 636],
        [1391, 566],
        [1256, 722],
        [114, 572],
      ].map(([x, y]) => (
        <use key={x} href="#grass" x={x} y={y} />
      ))}
      {[
        [246, 689],
        [273, 716],
        [349, 678],
        [1251, 650],
        [1280, 635],
        [1340, 723],
        [951, 731],
        [988, 706],
        [52, 608],
      ].map(([x, y], i) => (
        <use
          key={x}
          href="#flower"
          transform={`translate(${x} ${y}) scale(${i % 3 === 0 ? 1 : 0.68})`}
        />
      ))}
    </svg>
  );
}

export function Folder({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 76 61" aria-hidden="true" className="os-folder">
      <g stroke="#1f2032" strokeWidth="2.6" strokeLinejoin="round">
        <path fill="#1f2032" d="M7 19H74V54Q74 59 68 59H11Q7 59 7 55Z" />
        <path fill="#ffba48" d="M3 49V9Q3 4 8 4H27L35 12H65Q70 12 70 18V47Z" />
        <path fill="#fffef4" d="M8 16H66V32H8Z" />
        <path
          fill="#ffce59"
          d="M3 24Q3 20 8 20H67Q72 20 72 25V51Q72 56 67 56H8Q3 56 3 51Z"
        />
      </g>
      <path
        d="M6 26Q6 23 9 23H67"
        fill="none"
        stroke="#ffe598"
        strokeWidth="3"
      />
      <rect x="13" y="32" width="21" height="5" rx="1" fill="#ffefb8" />
      <circle
        cx="58"
        cy="43"
        r="6.5"
        stroke="#1f2032"
        strokeWidth="2"
        fill={["#a0ecc0", "#c7b4fa", "#ff9d8a", "#90cdff"][index % 4]}
      />
    </svg>
  );
}

export function Doc() {
  return (
    <svg
      width="20"
      height="22"
      viewBox="0 0 20 22"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <path d="M3 1h9l5 5v15H3Z" fill="#fffef5" />
      <path d="M12 1v6h5M6 11h8M6 15h6" />
    </svg>
  );
}

export function Mark() {
  return (
    <svg width="27" height="27" viewBox="0 0 30 30" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
        <path fill="#af97fa" d="M15 2L28 15 15 28 2 15Z" />
        <path fill="#ffe387" d="M15 8V22M8 15H22M10 10L20 20M20 10L10 20" />
      </g>
    </svg>
  );
}
