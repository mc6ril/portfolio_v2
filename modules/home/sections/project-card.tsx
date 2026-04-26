import type { Project } from "@/domains/portfolio/core/portfolio.types";
import { ActionLink } from "@/shared/ui/action-link";
import { TagList } from "@/shared/ui/tag-list";

type ProjectCardProps = {
  project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-black uppercase tracking-[0.14em] text-neutral-500">
        {project.eyebrow}
      </p>
      <h3 className="mt-3 text-2xl font-black tracking-tight text-neutral-950">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-neutral-600">{project.summary}</p>

      <div className="mt-5 grid gap-3">
        {project.highlights.map((highlight) => (
          <div key={highlight.label} className="border-l-2 border-neutral-200 pl-3">
            <p className="text-sm font-black text-neutral-950">
              {highlight.value}
            </p>
            <p className="text-xs font-semibold text-neutral-500">
              {highlight.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <TagList items={project.stack.slice(0, 4)} />
      </div>

      <ActionLink href={`/projects/${project.slug}`} variant="secondary" className="mt-6">
        View project
      </ActionLink>
    </article>
  );
};
