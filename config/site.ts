export const siteConfig = {
  name: "Yash Bagga",
  title: "Yash Bagga — Software Engineer Portfolio",
  description:
    "Backend-first software engineer building reliable Go APIs, PostgreSQL systems, durable workers, and production mobile products.",
  canonicalUrl: "https://yash-bagga-backend-portfolio-lac.vercel.app",
  email: "yashb150603@gmail.com",
  resumeUrl: "/resume/Yash_Bagga_Resume.pdf",
  navigation: [
    { label: "Work", href: "/#work" },
    { label: "Experience", href: "/#experience" },
    { label: "Stack", href: "/#stack" },
    { label: "About", href: "/#about" },
  ],
} as const;

export const shareImage = {
  url: `${siteConfig.canonicalUrl}/og-yash-desktop-48bbe681.png`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Yash Bagga, Backend Engineer, in a split macOS and Yash OS desktop",
};
