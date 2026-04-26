import type { ProjectLink } from "@/domains/portfolio/core/portfolio.types";
import { ActionLink } from "@/shared/ui/action-link";

type ProjectLinksProps = {
  links: ProjectLink[];
};

export const ProjectLinks = ({ links }: ProjectLinksProps) => {
  if (links.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      {links.map((link) => (
        <ActionLink key={link.href} href={link.href} variant="secondary">
          {link.label}
        </ActionLink>
      ))}
    </div>
  );
};
