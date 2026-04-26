import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/domains/portfolio/content/project-catalog";
import { ProjectDiscussionSection } from "@/modules/projects/project-discussion-section";
import { ProjectHero } from "@/modules/projects/project-hero";
import { ProjectScreenshotSection } from "@/modules/projects/project-screenshot-section";
import { ProjectStorySection } from "@/modules/projects/project-story-section";
import { SiteFooter } from "@/presentation/layout/site-footer";
import { SiteHeader } from "@/presentation/layout/site-header";

type ProjectPageProps = {
  slug: string;
};

export const ProjectPage = ({ slug }: ProjectPageProps) => {
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main>
        <ProjectHero project={project} />
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:px-8">
          <ProjectStorySection sections={project.story} />
          <ProjectDiscussionSection topics={project.discussionTopics} />
          <ProjectScreenshotSection screenshots={project.screenshots} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
};
