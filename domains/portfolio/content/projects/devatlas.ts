import type { Project } from "@/domains/portfolio/core/portfolio.types";

export const devAtlasProject: Project = {
  slug: "devatlas",
  title: "DevAtlas",
  eyebrow: "Developer experience project",
  role: "Personal engineering standards project",
  summary:
    "Documentation web app for React and React Native standards.",
  highlights: [
    {
      label: "DX",
      value: "Docs app",
      detail: "Standards and checklists",
    },
    {
      label: "Architecture",
      value: "Architecture",
      detail: "Project structure guidance",
    },
    {
      label: "Review",
      value: "PR guide",
      detail: "Review checklist",
    },
  ],
  story: [
    {
      title: "The product",
      body: "DevAtlas is a documentation app for React and React Native standards. It organizes standards, examples, and checklists so a developer can find the right pattern quickly.",
      points: [
        "Next.js documentation app",
        "React and React Native standards",
        "Pages for onboarding, architecture, testing, and pull requests",
      ],
    },
    {
      title: "My role",
      body: "I built the structure, content model, and pages. I also wrote the first standards around project structure, UI, TypeScript, API mapping, tests, and pull requests.",
      points: [
        "Built the documentation structure and pages",
        "Created reusable data structures for the docs content",
        "Added role and task-based entry points",
      ],
    },
    {
      title: "What was hard",
      body: "The hard part was making documentation useful in real work. Long theory does not help during a pull request, so the content had to stay short, searchable, and practical.",
      points: [
        "Making technical standards easy to find",
        "Keeping examples short and usable",
        "Supporting onboarding and code review in the same tool",
      ],
    },
    {
      title: "Result",
      body: "The project is live and shows how I structure technical knowledge: clear navigation, reusable patterns, and practical checklists.",
      points: [
        "Public documentation app",
        "Reusable patterns and checklists",
        "Useful for onboarding and pull request reviews",
      ],
    },
  ],
  discussionTopics: [
    "How to make technical documentation useful during daily development.",
    "How to organize standards by user intent instead of long categories.",
    "How to turn repeated review comments into reusable guidance.",
  ],
  screenshots: [
    {
      src: "/projects/devatlas/home.webp",
      alt: "DevAtlas home page with role shortcuts and documentation entry points",
      caption: "Home page: fast entry points for developers and reviewers.",
      orientation: "landscape",
    },
    {
      src: "/projects/devatlas/architecture-overview.webp",
      alt: "DevAtlas architecture overview documentation page",
      caption: "Architecture page: concise rules, examples, and checklist.",
      orientation: "landscape",
    },
    {
      src: "/projects/devatlas/pr-checklist.webp",
      alt: "DevAtlas pull request checklist documentation page",
      caption: "PR checklist: review criteria tied to standards.",
      orientation: "landscape",
    },
  ],
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "App Router"],
  links: [
    {
      label: "Open website",
      href: "https://dev-atlas-snowy.vercel.app/",
    },
    {
      label: "View GitHub",
      href: "https://github.com/mc6ril/DevAtlas",
    },
  ],
};
