import type { Project } from "@/domains/portfolio/core/portfolio.types";

export const workbenchProject: Project = {
  slug: "workbench",
  title: "Workbench",
  eyebrow: "Architecture-focused product",
  role: "Founder-side project for Tribu Nova",
  summary:
    "Web app for organizing family projects, members, permissions, and tasks.",
  highlights: [
    {
      label: "Architecture",
      value: "Next.js",
      detail: "Full product structure",
    },
    {
      label: "Product model",
      value: "Projects",
      detail: "Members and permissions",
    },
    {
      label: "Quality",
      value: "Board",
      detail: "Tickets and comments",
    },
  ],
  story: [
    {
      title: "The product",
      body: "Workbench is a web app for organizing shared family projects. A project can have members, permissions, settings, billing, and enabled modules.",
      points: [
        "Workspaces and shared projects",
        "Members, permissions, settings, and billing",
        "Board module with tickets, comments, and Kanban workflows",
      ],
    },
    {
      title: "My role",
      body: "I designed and built the product structure: workspace, project, permissions, and the first module. The goal was to keep the product simple while leaving room for new modules later.",
      points: [
        "Built the workspace and project structure",
        "Modeled members, permissions, settings, and billing flows",
        "Built the board module with tickets and comments",
      ],
    },
    {
      title: "What was hard",
      body: "The challenge was keeping the architecture useful without making the MVP heavy. Permissions had to stay understandable, and future modules could not be blocked by the first board feature.",
      points: [
        "Keeping permissions understandable",
        "Clarifying who can edit and manage each project",
        "Adding modules without coupling everything to the board feature",
      ],
    },
    {
      title: "Result",
      body: "Workbench now has a clear foundation for a multi-module product. The project model, permissions, and board module can evolve without rewriting the whole app.",
      points: [
        "Working foundation for a multi-module product",
        "Clear project and permission model",
        "Product can evolve one module at a time",
      ],
    },
  ],
  discussionTopics: [
    "How to keep an MVP simple while planning for future modules.",
    "How to make permissions readable for non-technical users.",
    "How to split product areas so the code stays understandable.",
  ],
  screenshots: [],
  stack: ["Next.js", "React", "TypeScript", "Supabase", "Stripe", "Jest", "Sass"],
  links: [
    {
      label: "Open website",
      href: "https://tribu-nova.vercel.app/",
    },
    {
      label: "View GitHub",
      href: "https://github.com/mc6ril/workbench",
    },
  ],
};
