import type { Experience } from "@/domains/portfolio/core/portfolio.types";
import { TagList } from "@/shared/ui/tag-list";

type ExperienceItemProps = {
  experience: Experience;
};

export const ExperienceItem = ({ experience }: ExperienceItemProps) => {
  return (
    <article className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-2xl font-black text-neutral-950">
            {experience.company}
          </h3>
          <p className="mt-1 text-sm font-bold text-teal-800">{experience.role}</p>
        </div>
        <p className="text-sm font-bold text-neutral-500">
          {experience.period} - {experience.location}
        </p>
      </div>

      <p className="mt-4 text-sm leading-6 text-neutral-600">{experience.summary}</p>

      <ul className="mt-5 grid gap-3">
        {experience.bullets.map((bullet) => (
          <li key={bullet} className="border-l-2 border-neutral-200 pl-3 text-sm leading-6 text-neutral-700">
            {bullet}
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <TagList items={experience.stack} />
      </div>
    </article>
  );
};
