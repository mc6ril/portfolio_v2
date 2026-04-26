import type { ValuePillar } from "@/domains/portfolio/core/portfolio.types";

type ValuePillarCardProps = {
  pillar: ValuePillar;
};

export const ValuePillarCard = ({ pillar }: ValuePillarCardProps) => {
  return (
    <article className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
      <h3 className="text-xl font-black text-neutral-950">{pillar.title}</h3>
      <p className="mt-3 text-sm leading-6 text-neutral-600">
        {pillar.description}
      </p>
      <ul className="mt-5 space-y-2">
        {pillar.proofPoints.map((point) => (
          <li key={point} className="border-l-2 border-neutral-200 pl-3 text-sm font-semibold text-neutral-800">
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
};
