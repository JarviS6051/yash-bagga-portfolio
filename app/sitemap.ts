import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.canonicalUrl, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((study) => ({
      url: `${siteConfig.canonicalUrl}/work/${study.projectSlug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
