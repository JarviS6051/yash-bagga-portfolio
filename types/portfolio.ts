export type LinkKind =
  "case-study" | "github" | "live" | "play-store" | "app-store";

export interface ExternalLink {
  label: string;
  href: string;
  kind: LinkKind;
}

export interface Profile {
  name: string;
  initials: string;
  role: string;
  headline: string;
  heroTerms: string[];
  biography: string[];
  location: string;
  availability: string;
  email: string;
  education: {
    institution: string;
    degree: string;
    period: string;
  };
  socialLinks: {
    github: string;
    linkedin: string;
    leetcode: string;
  };
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export interface HeadingCopy {
  eyebrow: string;
  title: string;
}

export interface HomepageCopy {
  hero: {
    eyebrow: string;
    support: string;
    accessibleHeadline: string;
  };
  telemetry: SectionCopy;
  work: SectionCopy;
  experience: SectionCopy;
  capabilities: SectionCopy;
  about: HeadingCopy;
  contact: SectionCopy;
}

export interface Metric {
  value: string;
  label: string;
  context: string;
}

export interface Project {
  slug: string;
  title: string;
  eyebrow: string;
  period: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: ExternalLink[];
  featured: boolean;
  order: number;
  accent: "coral" | "mint" | "amber";
}

export interface Experience {
  employer: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  technologies: string[];
  links: ExternalLink[];
  current?: boolean;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export interface Achievement {
  metric: string;
  title: string;
  detail: string;
  evidence?: string;
}

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface DemoStage {
  id: string;
  label: string;
  detail: string;
  signal: string;
}

export interface JobLifecycleDemo {
  kind: "job-lifecycle";
  sectionLabel: string;
  sectionHeading: string;
  title: string;
  description: string;
  actionLabel: string;
  resetLabel: string;
  stages: DemoStage[];
}

export interface RoleContract {
  id: string;
  label: string;
  input: string;
  model: string;
  explanation: string;
  persistence: string;
}

export interface RoleContractsDemo {
  kind: "role-contracts";
  sectionLabel: string;
  sectionHeading: string;
  title: string;
  description: string;
  roles: RoleContract[];
  limitation: string;
}

export type CaseStudyDemo = JobLifecycleDemo | RoleContractsDemo;

export interface CaseStudySection {
  title: string;
  body: string[];
  bullets?: string[];
}

export interface CaseStudy {
  projectSlug: string;
  kicker: string;
  summary: string;
  challenge: string;
  ownership: string;
  architecture: ArchitectureStep[];
  demo: CaseStudyDemo;
  sections: CaseStudySection[];
  outcomes: string[];
  caveat?: string;
}
