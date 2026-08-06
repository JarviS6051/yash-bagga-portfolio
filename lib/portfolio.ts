import { achievements } from "@/data/achievements";
import { caseStudies } from "@/data/case-studies";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { validatePortfolioData } from "@/data/schema";
import { skillGroups } from "@/data/skills";

export const portfolioData = validatePortfolioData({
  profile,
  projects,
  experience,
  skillGroups,
  achievements,
  caseStudies,
});

const projectsBySlug = new Map(
  portfolioData.projects.map((project) => [project.slug, project]),
);
const studiesBySlug = new Map(
  portfolioData.caseStudies.map((study) => [study.projectSlug, study]),
);

export function getFeaturedProjects() {
  return portfolioData.projects
    .filter((project) => project.featured)
    .toSorted((left, right) => left.order - right.order);
}

export function getSupportingProjects() {
  return portfolioData.projects
    .filter((project) => !project.featured)
    .toSorted((left, right) => left.order - right.order);
}

export function getProject(slug: string) {
  return projectsBySlug.get(slug);
}

export function getCaseStudy(slug: string) {
  const project = getProject(slug);
  const study = studiesBySlug.get(slug);
  return project && study ? { project, study } : undefined;
}
