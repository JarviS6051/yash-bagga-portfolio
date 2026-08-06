import type { Experience } from "@/types/portfolio";

export const experience: Experience[] = [
  {
    employer: "Kumpanio Private Limited",
    role: "Software Engineer",
    period: "Feb 2026 — Present",
    location: "Delhi / Hybrid",
    summary:
      "Owning production marketplace journeys across identity, discovery, bookings, payments, and real-time communication.",
    achievements: [
      "Implemented role-based onboarding, KYC, location-gated meeting pins, and multi-step event scheduling.",
      "Integrated companion discovery, applications, booking lifecycle actions, and Cashfree checkout.",
      "Built Socket.IO chat flows with read, block, and report states through tRPC and TanStack Query.",
    ],
    technologies: [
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
    current: true,
  },
  {
    employer: "Marshee Private Limited",
    role: "Software Engineer",
    period: "Aug 2025 — Jan 2026",
    location: "Delhi",
    summary:
      "Delivered a connected pet-care application spanning identity, commerce, education, fitness, and BLE hardware.",
    achievements: [
      "Built Firebase authentication, marketplace, training modules, and a fitness dashboard.",
      "Integrated BLE-IoT device connectivity into the React Native application.",
      "Patched React Native ErrorUtils to intercept and recover from targeted ble-plx connection failures.",
    ],
    technologies: ["React Native", "TypeScript", "Firebase", "BLE"],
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
  },
  {
    employer: "Symfor",
    role: "Software Developer Intern",
    period: "Jun 2025 — Aug 2025",
    location: "India",
    summary:
      "Shipped operational interfaces and client-specific product work across connected cooking, hiring, and internal workflow products.",
    achievements: [
      "Architected Qzene’s admin console for recipe management, analytics, moderation, and live device monitoring.",
      "Revamped RedString’s job portal and enforced token-based access to premium features.",
      "Crafted an animated operations portal for GoWiggle.",
    ],
    technologies: ["React", "TypeScript", "AI integrations", "Access control"],
    links: [],
  },
];
