import { projects } from "@/domains/portfolio/content/project-catalog";
import { SectionHeading } from "@/shared/ui/section-heading";
import { ProjectCard } from "@/modules/home/sections/project-card";

export const ProjectsSection = () => {
  return (
    <section id="projects" className="bg-neutral-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Projects" />

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
