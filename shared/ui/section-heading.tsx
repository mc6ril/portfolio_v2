import { cn } from "@/shared/ui/class-names";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) => {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <p className="text-sm font-black uppercase tracking-[0.14em] text-teal-700">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-3xl font-black tracking-tight text-neutral-950 sm:text-4xl",
          eyebrow ? "mt-3" : undefined,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-neutral-600 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
};
