import type { SkillGroup } from "@/types/portfolio";

export const skillGroups: SkillGroup[] = [
  {
    title: "APIs & data",
    description: "Correctness at the boundary and in the database.",
    skills: [
      "Go",
      "Gin",
      "PostgreSQL",
      "SQL",
      "REST APIs",
      "JWT / OAuth",
      "Zod",
    ],
  },
  {
    title: "Reliability",
    description: "Work that survives retries, races, and partial failure.",
    skills: [
      "Durable workers",
      "SKIP LOCKED",
      "Leases",
      "Idempotency",
      "Rate limits",
      "CI/CD",
    ],
  },
  {
    title: "Cloud & infrastructure",
    description: "Deployable systems with explicit operational boundaries.",
    skills: [
      "Docker",
      "GCP",
      "Terraform",
      "GCS",
      "Firebase",
      "Supabase",
      "GitHub Actions",
    ],
  },
  {
    title: "Product delivery",
    description: "Backend depth connected to production user experiences.",
    skills: [
      "Flutter",
      "React Native",
      "Expo",
      "TypeScript",
      "TanStack Query",
      "tRPC",
      "Socket.IO",
    ],
  },
];
