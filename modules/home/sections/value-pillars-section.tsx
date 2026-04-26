import { valuePillars } from "@/domains/portfolio/content/value-pillars";
import { SectionHeading } from "@/shared/ui/section-heading";
import { ValuePillarCard } from "@/modules/home/sections/value-pillar-card";

export const ValuePillarsSection = () => {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Skills" />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {valuePillars.map((pillar) => (
            <ValuePillarCard key={pillar.title} pillar={pillar} />
          ))}
        </div>
      </div>
    </section>
  );
};
