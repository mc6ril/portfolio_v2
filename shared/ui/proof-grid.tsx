import type { ProofPoint } from "@/domains/portfolio/core/portfolio.types";

type ProofGridProps = {
  items: ProofPoint[];
};

export const ProofGrid = ({ items }: ProofGridProps) => {
  return (
    <dl className="grid gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm"
        >
          <dt className="text-xs font-black uppercase tracking-[0.12em] text-neutral-500">
            {item.label}
          </dt>
          <dd className="mt-2 text-xl font-black text-neutral-950">
            {item.value}
          </dd>
          <dd className="mt-1 text-sm leading-6 text-neutral-600">{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
};
