import { z } from "zod";
import type {
  Achievement,
  CaseStudy,
  Experience,
  Profile,
  Project,
  SkillGroup,
} from "@/types/portfolio";

const externalUrl = z
  .string()
  .url()
  .refine((value) => value.startsWith("https://"), {
    message: "External URLs must use HTTPS",
  });

const linkSchema = z.object({
  label: z.string().min(1),
  href: z
    .string()
    .min(1)
    .refine(
      (value) => value.startsWith("/") || externalUrl.safeParse(value).success,
      {
        message: "Links must be root-relative or HTTPS",
      },
    ),
  kind: z.enum(["case-study", "github", "live", "play-store", "app-store"]),
});

const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  eyebrow: z.string().min(1),
  period: z.string().min(4),
  description: z.string().min(40),
  highlights: z.array(z.string().min(12)).min(1),
  stack: z.array(z.string().min(1)).min(1),
  links: z.array(linkSchema),
  featured: z.boolean(),
  order: z.number().int().positive(),
  accent: z.enum(["coral", "mint", "amber"]),
});

const experienceSchema = z.object({
  employer: z.string().min(1),
  role: z.string().min(1),
  period: z.string().min(4),
  location: z.string().min(1),
  summary: z.string().min(30),
  achievements: z.array(z.string().min(12)).min(1),
  technologies: z.array(z.string().min(1)).min(1),
  links: z.array(linkSchema),
  current: z.boolean().optional(),
});

const caseStudySchema = z.object({
  projectSlug: z.string().min(1),
  kicker: z.string().min(1),
  summary: z.string().min(60),
  challenge: z.string().min(60),
  ownership: z.string().min(60),
  architecture: z
    .array(z.object({ label: z.string().min(1), detail: z.string().min(1) }))
    .min(3),
  sections: z
    .array(
      z.object({
        title: z.string().min(1),
        body: z.array(z.string().min(30)).min(1),
        bullets: z.array(z.string().min(1)).optional(),
      }),
    )
    .min(2),
  outcomes: z.array(z.string().min(12)).min(1),
  caveat: z.string().min(50).optional(),
});

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  skillGroups: SkillGroup[];
  achievements: Achievement[];
  caseStudies: CaseStudy[];
}

export function validatePortfolioData(data: PortfolioData): PortfolioData {
  const result = z
    .object({
      profile: z.object({
        name: z.string().min(1),
        initials: z.string().min(1),
        role: z.string().min(1),
        headline: z.string().min(20),
        supportingLine: z.string().min(20),
        biography: z.array(z.string().min(30)).min(1),
        location: z.string().min(1),
        availability: z.string().min(1),
        email: z.string().email(),
        education: z.object({
          institution: z.string(),
          degree: z.string(),
          period: z.string(),
        }),
        socialLinks: z.object({
          github: externalUrl,
          linkedin: externalUrl,
          leetcode: externalUrl,
        }),
      }),
      projects: z.array(projectSchema).min(1),
      experience: z.array(experienceSchema).min(1),
      skillGroups: z
        .array(
          z.object({
            title: z.string().min(1),
            description: z.string().min(1),
            skills: z.array(z.string().min(1)).min(1),
          }),
        )
        .min(1),
      achievements: z
        .array(
          z.object({
            metric: z.string().min(1),
            title: z.string().min(1),
            detail: z.string().min(1),
            evidence: externalUrl.optional(),
          }),
        )
        .min(1),
      caseStudies: z.array(caseStudySchema).min(1),
    })
    .parse(data);

  const projectSlugs = result.projects.map((project) => project.slug);
  if (new Set(projectSlugs).size !== projectSlugs.length) {
    throw new Error("Project slugs must be unique");
  }

  const caseStudySlugs = result.caseStudies.map((study) => study.projectSlug);
  if (new Set(caseStudySlugs).size !== caseStudySlugs.length) {
    throw new Error("Case study slugs must be unique");
  }

  const knownProjects = new Set(projectSlugs);
  for (const study of result.caseStudies) {
    if (!knownProjects.has(study.projectSlug)) {
      throw new Error(
        `Case study references unknown project: ${study.projectSlug}`,
      );
    }
  }

  const studyProjects = new Set(caseStudySlugs);
  for (const project of result.projects.filter((entry) => entry.featured)) {
    const hasDestination =
      studyProjects.has(project.slug) || project.links.length > 0;
    if (!hasDestination) {
      throw new Error(`Featured project has no destination: ${project.slug}`);
    }
  }

  return data;
}
