import { AboutContact } from "@/components/sections/about-contact";
import { Capabilities } from "@/components/sections/capabilities";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Hero } from "@/components/sections/hero";
import { Metrics } from "@/components/sections/metrics";
import { profile } from "@/data/profile";
import { siteConfig } from "@/config/site";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Backend Software Engineer",
    email: `mailto:${profile.email}`,
    url: siteConfig.canonicalUrl,
    sameAs: [
      profile.socialLinks.github,
      profile.socialLinks.linkedin,
      profile.socialLinks.leetcode,
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.institution,
    },
    knowsAbout: [
      "Go",
      "PostgreSQL",
      "REST APIs",
      "Docker",
      "Google Cloud Platform",
      "Flutter",
      "React Native",
    ],
  };
  const serializedStructuredData = JSON.stringify(structuredData).replaceAll(
    "<",
    "\\u003c",
  );

  return (
    <main id="main-content">
      <script
        dangerouslySetInnerHTML={{ __html: serializedStructuredData }}
        type="application/ld+json"
      />
      <Hero />
      <Metrics />
      <FeaturedWork />
      <ExperienceSection />
      <Capabilities />
      <AboutContact />
    </main>
  );
}
