export type ContactLink = {
  label: string;
  href: string;
};

export type ProofPoint = {
  label: string;
  value: string;
  detail: string;
};

export type ValuePillar = {
  title: string;
  description: string;
  proofPoints: string[];
};

export type ProjectSlug = "perifit-pump" | "workbench" | "devatlas";

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectStorySection = {
  title: string;
  body: string;
  points: string[];
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
  orientation: "landscape" | "portrait" | "square";
};

export type Project = {
  slug: ProjectSlug;
  title: string;
  eyebrow: string;
  role: string;
  summary: string;
  highlights: ProofPoint[];
  story: ProjectStorySection[];
  discussionTopics: string[];
  screenshots: ProjectScreenshot[];
  stack: string[];
  links: ProjectLink[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export type TechStackUse = {
  project: string;
  context: string;
  items: string[];
};
