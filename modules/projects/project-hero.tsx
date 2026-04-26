import Link from "next/link";
import type { Project } from "@/domains/portfolio/core/portfolio.types";
import { ProjectLinks } from "@/modules/projects/project-links";
import { TagList } from "@/shared/ui/tag-list";

type ProjectHeroProps = {
  project: Project;
};

export const ProjectHero = ({ project }: ProjectHeroProps) => {
  return (
    <section className="border-b border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/#projects"
          className="text-sm font-bold text-teal-800 transition hover:text-teal-950"
        >
          Back
        </Link>

        <div className="mt-8 max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.14em] text-teal-700">
            {project.eyebrow}
          </p>
          <h1 className="mt-4 text-5xl font-black tracking-tight text-neutral-950 sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 text-base font-bold text-neutral-700">
            {project.role}
          </p>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
            {project.summary}
          </p>
          <div className="mt-6">
            <TagList items={project.stack} />
          </div>
          <div className="mt-8">
            <ProjectLinks links={project.links} />
          </div>
        </div>
      </div>
    </section>
  );
};
