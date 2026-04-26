import type { Project, ProjectSlug } from "@/domains/portfolio/core/portfolio.types";
import { devAtlasProject } from "@/domains/portfolio/content/projects/devatlas";
import { perifitPumpProject } from "@/domains/portfolio/content/projects/perifit-pump";
import { workbenchProject } from "@/domains/portfolio/content/projects/workbench";

export const projects: Project[] = [
  perifitPumpProject,
  workbenchProject,
  devAtlasProject,
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find((project) => project.slug === slug);
};

export const isProjectSlug = (slug: string): slug is ProjectSlug => {
  return projects.some((project) => project.slug === slug);
};
