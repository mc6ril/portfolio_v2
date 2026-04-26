import { techStackUses } from "@/domains/portfolio/content/tech-stack";
import { SectionHeading } from "@/shared/ui/section-heading";
import { cn } from "@/shared/ui/class-names";

export const TechStackSection = () => {
  return (
    <section className="bg-neutral-50 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Tech stack" />

        <div className="mt-8 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
          {techStackUses.map((stack, index) => (
            <article
              key={stack.project}
              className={cn(
                "grid gap-4 border-neutral-200 p-5 md:grid-cols-[220px_minmax(0,1fr)] md:items-center",
                index > 0 ? "border-t" : undefined,
              )}
            >
              <div>
                <h3 className="text-lg font-black text-neutral-950">
                  {stack.project}
                </h3>
                <p className="mt-1 text-sm font-semibold text-neutral-500">
                  {stack.context}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2">
                {stack.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-sm font-semibold text-neutral-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
