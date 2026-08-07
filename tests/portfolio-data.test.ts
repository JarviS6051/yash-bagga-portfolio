import assert from "node:assert/strict";
import test from "node:test";
import { achievements } from "@/data/achievements";
import { caseStudies } from "@/data/case-studies";
import { homepageCopy } from "@/data/content";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { validatePortfolioData } from "@/data/schema";
import { skillGroups } from "@/data/skills";
import { getCaseStudy, getFeaturedProjects } from "@/lib/portfolio";

const validData = {
  homepageCopy,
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

test("homepage copy remains complete and editable", () => {
  assert.equal(
    homepageCopy.work.title,
    "Two systems. Real engineering tradeoffs.",
  );
  assert.match(homepageCopy.hero.accessibleHeadline, /real users/);
});

test("incomplete homepage copy is rejected", () => {
  assert.throws(() =>
    validatePortfolioData({
      ...validData,
      homepageCopy: {
        ...homepageCopy,
        hero: { ...homepageCopy.hero, support: "Too short" },
      },
    }),
  );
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

test("job lifecycle demos require a complete recovery path", () => {
  const study = caseStudies[0];
  assert.equal(study.demo.kind, "job-lifecycle");
  const invalidStudies = [
    {
      ...study,
      demo: { ...study.demo, stages: study.demo.stages.slice(0, 2) },
    },
  ];
  assert.throws(() =>
    validatePortfolioData({ ...validData, caseStudies: invalidStudies }),
  );
});

test("case-study demos require editable section copy", () => {
  const study = caseStudies[0];
  const invalidStudies = [
    {
      ...study,
      demo: { ...study.demo, sectionHeading: "" },
    },
  ];
  assert.throws(() =>
    validatePortfolioData({ ...validData, caseStudies: invalidStudies }),
  );
});

test("role contract demos require all three audiences", () => {
  const study = caseStudies[1];
  assert.equal(study.demo.kind, "role-contracts");
  const invalidStudies = [
    {
      ...study,
      demo: { ...study.demo, roles: study.demo.roles.slice(0, 2) },
    },
  ];
  assert.throws(() =>
    validatePortfolioData({ ...validData, caseStudies: invalidStudies }),
  );
});

test("demo IDs remain unique for stable keys and accessible controls", () => {
  const study = caseStudies[0];
  assert.equal(study.demo.kind, "job-lifecycle");
  const invalidStudies = [
    {
      ...study,
      demo: {
        ...study.demo,
        stages: [study.demo.stages[0], ...study.demo.stages],
      },
    },
  ];

  assert.throws(
    () => validatePortfolioData({ ...validData, caseStudies: invalidStudies }),
    /Demo IDs must be unique/,
  );
});
