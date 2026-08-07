# Yash Bagga — Backend Portfolio

A recruiter-focused portfolio built with React, TypeScript, Tailwind CSS, Motion, and vinext. The site is intentionally static and keeps editable career content separate from presentation code.

## Updating portfolio content

You should rarely need to edit a component. Update the matching file in `data/` instead:

| Change                                                  | File                   |
| ------------------------------------------------------- | ---------------------- |
| Headline, rotating terms, biography, education, metrics | `data/profile.ts`      |
| Add, remove, reorder, or feature a project              | `data/projects.ts`     |
| Add or update a role                                    | `data/experience.ts`   |
| Change technology groups                                | `data/skills.ts`       |
| Add an achievement                                      | `data/achievements.ts` |
| Update case studies or their interactive demos          | `data/case-studies.ts` |
| Navigation, SEO defaults, résumé path                   | `config/site.ts`       |

Projects use `featured` and `order` fields, so homepage visibility and order do not require component changes. A case study becomes available at `/work/<projectSlug>` when its data record references an existing project.

Replace `public/resume/Yash_Bagga_Resume.pdf` to update the downloadable résumé without changing any links.

## Project shape

- `app/` contains route composition and metadata.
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
npm test
```

`npm test` runs content tests, creates the production build, and verifies the rendered homepage and case-study routes.
