import type { Metadata } from "next";
import { getProjectBySlug, projects } from "@/domains/portfolio/content/project-catalog";
import { ProjectPage } from "@/presentation/pages/project-page";

type ProjectRouteProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const generateStaticParams = () => {
  return projects.map((project) => ({
    slug: project.slug,
  }));
};

export const generateMetadata = async ({
  params,
}: ProjectRouteProps): Promise<Metadata> => {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
};

const ProjectRoute = async ({ params }: ProjectRouteProps) => {
  const { slug } = await params;

  return <ProjectPage slug={slug} />;
};

export default ProjectRoute;
