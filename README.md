# Yash OS — Yash Bagga’s portfolio

A desktop portfolio built with React, TypeScript and Next.js. Vercel builds the static homepage and case studies from `main` using `next build`. The local vinext build also supports rendered HTML tests.

Open a folder or use the in-page Terminal. Try `help`, `open repex` or `theme midnight`. The terminal reads portfolio data and never invokes a system shell. On mobile, the taskbar switches between windows. The chosen theme is saved locally when storage is available.

## Updating portfolio content

You should rarely need to edit a component. Update the matching file in `data/` instead:

| Change                                                  | File                   |
| ------------------------------------------------------- | ---------------------- |
| Name, biography, contact details, education | `data/profile.ts`      |
| Add, remove, or reorder a project              | `data/projects.ts`     |
| Add or update a role                                    | `data/experience.ts`   |
| Change technology groups                                | `data/skills.ts`       |
| Add an achievement                                      | `data/achievements.ts` |
| Update case studies or their interactive demos          | `data/case-studies.ts` |
| Navigation, SEO defaults, résumé path                   | `config/site.ts`       |

The desktop lists all projects by `order`. The `/#work`, `/#experience`, `/#stack` and `/#contact` links open their corresponding windows. A case study becomes available at `/work/<projectSlug>` when its data record references an existing project.

Replace `public/resume/Yash_Bagga_Resume.pdf` to update the downloadable résumé without changing any links.

## Project shape

- `app/` contains route composition and metadata.
- `app/desktop/` contains the window manager, artwork, theme controls and terminal. The homepage renders the desktop directly and redirects the early preview path `/desktop` to `/`.
- `components/` contains reusable UI, motion, layout, section, and case-study presentation.
- `data/` contains editable, JSX-free portfolio content.
- `types/portfolio.ts` defines the content contracts.
- `lib/portfolio.ts` validates and indexes content for the routes.
- `public/` contains the résumé, Haikei visual, and Open Graph image.
- `tests/` covers validation rules and server-rendered routes.

## Commands

```bash
npm install
npm run dev
npm run validate:data
npm run typecheck
npm run lint
pnpm test
npx next build
```

`pnpm test` runs content and window tests, creates the vinext build, and verifies the rendered homepage and case-study routes. Use `npx next build` to check the Vercel build locally.
