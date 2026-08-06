import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "repex",
    title: "Repex",
    eyebrow: "Medical record intelligence",
    period: "2026",
    description:
      "A production-configured medical platform built around secure records, durable background processing, and explainable AI analysis.",
    highlights: [
      "Owner-scoped profiles and medical records with signed GCS transfers",
      "Lease-based workers with retries, claim-token fencing, and SKIP LOCKED",
      "Encrypted backups, Terraform, rate limits, and secure account erasure",
    ],
    stack: [
      "Go",
      "PostgreSQL 18",
      "Docker",
      "GCP",
      "Terraform",
      "Flutter",
      "Gemini",
    ],
    links: [
      { label: "Read case study", href: "/work/repex", kind: "case-study" },
      {
        label: "Live experience",
        href: "https://medicalapp-503201.web.app/",
        kind: "live",
      },
    ],
    featured: true,
    order: 1,
    accent: "mint",
  },
  {
    slug: "exkuu",
    title: "ExKuu",
    eyebrow: "Compensation intelligence",
    period: "2025",
    description:
      "An ML-powered compensation intelligence product for salaried professionals, freelancers, and students in India.",
    highlights: [
      "Role-specific onboarding, profiles, valuations, credits, and contribution points",
      "Three evaluated XGBoost models with confidence ranges and SHAP explanations",
      "Aligned mobile forms, Postgres records, feature engineering, and inference contracts",
    ],
    stack: [
      "React Native",
      "Supabase",
      "PostgreSQL",
      "XGBoost",
      "FastAPI",
      "Python",
    ],
    links: [
      { label: "Read case study", href: "/work/exkuu", kind: "case-study" },
    ],
    featured: true,
    order: 2,
    accent: "coral",
  },
  {
    slug: "kumpanio",
    title: "Kumpanio",
    eyebrow: "Production marketplace",
    period: "2026 — Present",
    description:
      "A cross-platform marketplace for verified companions, meetings, events, bookings, payments, and real-time chat.",
    highlights: [
      "Role-based onboarding and KYC",
      "Location-gated meeting pins and multi-step event creation",
      "Cashfree checkout and Socket.IO messaging lifecycle",
    ],
    stack: [
      "React Native",
      "Expo",
      "tRPC",
      "TanStack Query",
      "Socket.IO",
      "Cashfree",
    ],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.kumpanio.app",
        kind: "play-store",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/kumpanio/id6762184944",
        kind: "app-store",
      },
    ],
    featured: false,
    order: 3,
    accent: "amber",
  },
  {
    slug: "marshee",
    title: "Marshee",
    eyebrow: "Connected pet care",
    period: "2025 — 2026",
    description:
      "A production mobile product combining marketplace, training, fitness dashboards, authentication, and BLE-connected devices.",
    highlights: [
      "Firebase authentication and product workflows",
      "BLE-IoT device connectivity",
      "Targeted global error recovery for ble-plx connection crashes",
    ],
    stack: ["React Native", "Firebase", "BLE", "TypeScript"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.marshee.petapp1",
        kind: "play-store",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/marshee/id6756906427",
        kind: "app-store",
      },
    ],
    featured: false,
    order: 4,
    accent: "coral",
  },
];
