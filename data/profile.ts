import type { Metric, Profile } from "@/types/portfolio";

export const profile: Profile = {
  name: "Yash Bagga",
  initials: "YB",
  role: "Backend-first software engineer",
  headline: "I build backend systems that stay correct in the real world.",
  supportingLine:
    "Go, PostgreSQL, durable workers, and cloud infrastructure — backed by production mobile delivery.",
  biography: [
    "I’m a Delhi Technological University graduate who builds reliable APIs, database-backed systems, and production-ready applications.",
    "At Kumpanio, I own marketplace workflows spanning onboarding, KYC, bookings, payments, and real-time messaging. I’m looking for backend engineering roles focused on Go, PostgreSQL, APIs, cloud systems, and reliability.",
  ],
  location: "Delhi, India",
  availability: "Open to backend roles · India / Remote",
  email: "yashb150603@gmail.com",
  education: {
    institution: "Delhi Technological University (formerly DCE)",
    degree: "B.Tech, Computer Science and Applied Mathematics",
    period: "2021 — 2025",
  },
  socialLinks: {
    github: "https://github.com/JarviS6051",
    linkedin: "https://www.linkedin.com/in/yash-bagga-65184822a/",
    leetcode: "https://leetcode.com/u/JarviS6051/",
  },
};

export const metrics: Metric[] = [
  {
    value: "72.2%",
    label: "Flutter coverage gate",
    context: "Race- and vulnerability-tested CI on Repex",
  },
  {
    value: "9,000",
    label: "ML training rows",
    context: "Three leakage-aware XGBoost models for ExKuu",
  },
  {
    value: "500+",
    label: "Problems solved",
    context: "Across competitive programming platforms",
  },
  {
    value: "iOS + Android",
    label: "Production delivery",
    context: "Shipped marketplace and connected-device products",
  },
];
