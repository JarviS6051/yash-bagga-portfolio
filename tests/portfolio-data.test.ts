import assert from "node:assert/strict";
import test from "node:test";
import { achievements } from "@/data/achievements";
import { caseStudies } from "@/data/case-studies";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { validatePortfolioData } from "@/data/schema";
import { skillGroups } from "@/data/skills";
import { getCaseStudy, getFeaturedProjects } from "@/lib/portfolio";

const validData = {
  profile,
  projects,
  experience,
  skillGroups,
  achievements,
  caseStudies,
};

test("portfolio data validates", () => {
  assert.doesNotThrow(() => validatePortfolioData(validData));
});

test("featured projects are ordered and have case studies", () => {
  const featured = getFeaturedProjects();
  assert.deepEqual(
    featured.map((project) => project.slug),
    ["repex", "exkuu"],
  );
  for (const project of featured) assert.ok(getCaseStudy(project.slug));
});

test("duplicate project slugs are rejected", () => {
  const duplicateProjects = [...projects, { ...projects[0], order: 99 }];
  assert.throws(
    () => validatePortfolioData({ ...validData, projects: duplicateProjects }),
    /Project slugs must be unique/,
  );
});

test("orphaned case studies are rejected", () => {
  const orphanedStudies = [
    { ...caseStudies[0], projectSlug: "unknown-project" },
  ];
  assert.throws(
    () => validatePortfolioData({ ...validData, caseStudies: orphanedStudies }),
    /unknown project/,
  );
});
