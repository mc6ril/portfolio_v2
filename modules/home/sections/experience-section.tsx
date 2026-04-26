import { experiences } from "@/domains/portfolio/content/experience";
import { SectionHeading } from "@/shared/ui/section-heading";
import { ExperienceItem } from "@/modules/home/sections/experience-item";

export const ExperienceSection = () => {
  return (
    <section id="experience" className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Experience" />

        <div className="mt-8 grid gap-4">
          {experiences.map((experience) => (
            <ExperienceItem key={experience.company} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  );
};
