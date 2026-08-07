import { z } from "zod";
import type {
  Achievement,
  CaseStudy,
  Experience,
  HomepageCopy,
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

const sectionCopySchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(20),
});

const headingCopySchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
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
  demo: z.discriminatedUnion("kind", [
    z.object({
      kind: z.literal("job-lifecycle"),
      sectionLabel: z.string().min(1),
      sectionHeading: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(30),
      actionLabel: z.string().min(1),
      resetLabel: z.string().min(1),
      stages: z
        .array(
          z.object({
            id: z.string().regex(/^[a-z0-9-]+$/),
            label: z.string().min(1),
            detail: z.string().min(20),
            signal: z.string().min(1),
          }),
        )
        .min(3),
    }),
    z.object({
      kind: z.literal("role-contracts"),
      sectionLabel: z.string().min(1),
      sectionHeading: z.string().min(1),
      title: z.string().min(1),
      description: z.string().min(30),
      roles: z
        .array(
          z.object({
            id: z.string().regex(/^[a-z0-9-]+$/),
            label: z.string().min(1),
            input: z.string().min(10),
            model: z.string().min(10),
            explanation: z.string().min(10),
            persistence: z.string().min(10),
          }),
        )
        .min(3),
      limitation: z.string().min(30),
    }),
  ]),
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
  homepageCopy: HomepageCopy;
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
      homepageCopy: z.object({
        hero: z.object({
          eyebrow: z.string().min(1),
          support: z.string().min(20),
          accessibleHeadline: z.string().min(20),
        }),
        telemetry: sectionCopySchema,
        work: sectionCopySchema,
        experience: sectionCopySchema,
        capabilities: sectionCopySchema,
        about: headingCopySchema,
        contact: sectionCopySchema,
      }),
      profile: z.object({
        name: z.string().min(1),
        initials: z.string().min(1),
        role: z.string().min(1),
        headline: z.string().min(20),
        heroTerms: z.array(z.string().min(2)).min(3),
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

    const demoIds =
      study.demo.kind === "job-lifecycle"
        ? study.demo.stages.map((stage) => stage.id)
        : study.demo.roles.map((role) => role.id);
    if (new Set(demoIds).size !== demoIds.length) {
      throw new Error(`Demo IDs must be unique: ${study.projectSlug}`);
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
