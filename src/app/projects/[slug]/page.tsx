import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SkipIntro } from "@/components/layout/SkipIntro";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { Navigation } from "@/components/layout/Navigation";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { site } from "@/data/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} · ${site.name}`,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <SkipIntro />
      <Navigation />
      <ProjectDetail project={project} />
      <nav className="section-pad flex flex-col gap-4 border-t border-line py-6 text-sm text-silver sm:flex-row sm:items-center sm:justify-between sm:py-8">
        <Link
          href={`/projects/${prev.slug}`}
          data-cursor="view"
          className="hover:text-accent"
        >
          ← {prev.title}
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          data-cursor="view"
          className="hover:text-accent sm:text-right"
        >
          {next.title} →
        </Link>
      </nav>
    </>
  );
}
