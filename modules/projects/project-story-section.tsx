import type { ProjectStorySection as ProjectStorySectionType } from "@/domains/portfolio/core/portfolio.types";

type ProjectStorySectionProps = {
  sections: ProjectStorySectionType[];
};

export const ProjectStorySection = ({ sections }: ProjectStorySectionProps) => {
  return (
    <section className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
      {sections.map((section, index) => (
        <article
          key={section.title}
          className="grid gap-5 border-neutral-200 p-5 md:grid-cols-[220px_minmax(0,1fr)] md:p-6"
        >
          <div className={index > 0 ? "border-t border-neutral-200 pt-6 md:border-t-0 md:pt-0" : undefined}>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-teal-700">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-neutral-950">
              {section.title}
            </h2>
          </div>

          <div className={index > 0 ? "md:border-t md:border-neutral-200 md:pt-6" : undefined}>
            <p className="max-w-3xl text-base leading-7 text-neutral-700">
              {section.body}
            </p>
            <ul className="mt-5 grid gap-2">
              {section.points.map((point) => (
                <li
                  key={point}
                  className="border-l-2 border-neutral-200 pl-3 text-sm font-semibold leading-6 text-neutral-800"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
};
