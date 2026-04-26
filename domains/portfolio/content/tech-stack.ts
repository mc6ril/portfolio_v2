import type { TechStackUse } from "@/domains/portfolio/core/portfolio.types";

export const techStackUses: TechStackUse[] = [
  {
    project: "Perifit Pump",
    context: "Connected mobile app",
    items: ["React Native", "TypeScript", "BLE", "Firebase", "Redux", "Jest", "Reanimated"],
  },
  {
    project: "Workbench",
    context: "Web app",
    items: ["Next.js", "React", "TypeScript", "Supabase", "Stripe", "Jest", "Sass"],
  },
  {
    project: "DevAtlas",
    context: "Documentation app",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "App Router"],
  },
];
