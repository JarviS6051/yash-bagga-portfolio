import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Desktop } from "@/app/desktop/desktop";
import { CaseStudyPage } from "@/components/case-study/case-study-page";
import { shareImage } from "@/config/site";
import { caseStudies } from "@/data/case-studies";
import { getCaseStudy } from "@/lib/portfolio";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.projectSlug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getCaseStudy(slug);
  if (!entry) return {};

  return {
    title: `${entry.project.title} case study`,
    description: entry.study.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: `${entry.project.title} — Engineering case study`,
      description: entry.study.summary,
      url: `/work/${slug}`,
      images: [shareImage],
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getCaseStudy(slug);
  if (!entry) notFound();
  return (
    <Desktop
      study={{
        slug,
        content: <CaseStudyPage project={entry.project} study={entry.study} />,
      }}
    />
  );
}
