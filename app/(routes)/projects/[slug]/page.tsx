import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectHero from "@/components/project-details/project-hero";
import ProjectSection from "@/components/project-details/project-section";
import ProjectOverview from "@/components/project-details/project-overview";
import ProjectNav from "@/components/project-details/project-nav";
import { SectionTitle } from "@/components/ui/project-section-title";
import { GameButton } from "@/components/ui/GameButton";
import { ProjectsDetailsData } from "@/data/ProjectsDetailsData";
import { plainText } from "@/lib/content";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Pages projets générées au build ; tout autre slug renvoie une vraie 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return ProjectsDetailsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = ProjectsDetailsData.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: plainText(
      project.cardDescription || project.description,
    ).slice(0, 200),
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: project.heroMedia ? { images: [project.heroMedia] } : undefined,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const index = ProjectsDetailsData.findIndex((p) => p.slug === slug);
  const project = ProjectsDetailsData[index];

  if (!project) notFound();

  const count = ProjectsDetailsData.length;
  const prev =
    count > 1 ? ProjectsDetailsData[(index - 1 + count) % count] : undefined;
  const next = count > 2 ? ProjectsDetailsData[(index + 1) % count] : undefined;

  return (
    <div className="bg-[#0e0e0e] py-12 text-white">
      <ProjectHero project={project} />

      <ProjectOverview project={project} />

      {project.sections.length > 0 && (
        <section
          aria-label="Design work"
          className="max-w-6xl xl:px-0 px-4 mx-auto pt-8 flex flex-col gap-24"
        >
          <SectionTitle title="Design work" />
          {project.sections.map((section, i) => (
            <ProjectSection key={i} section={section} index={i} />
          ))}
        </section>
      )}

      <div className="pt-32">
        <ProjectNav prev={prev} next={next} />
      </div>

      <div className="pt-16 pb-10 mx-auto text-center">
        <Link href="/contact">
          <GameButton as="span" variant="withIcon" size="large">
            Get in Touch
          </GameButton>
        </Link>
      </div>
    </div>
  );
}
