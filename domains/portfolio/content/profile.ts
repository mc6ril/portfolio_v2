import type { ContactLink, ProofPoint } from "@/domains/portfolio/core/portfolio.types";

export const profile = {
  name: "Cyril Lesot",
  headline: "Mobile Developer - React Native",
  subheadline:
    "I build mobile apps for production, with a focus on connected products, Bluetooth Low Energy, and reliable user flows.",
  location: "Paris, France",
  email: "cyril.lesot@yahoo.fr",
  cvHref: "/CV_Lesot_Cyril.pdf",
  githubHref: "https://github.com/mc6ril",
  currentRole: "Mobile Developer at Perifit",
};

export const heroProofPoints: ProofPoint[] = [
  {
    label: "Perifit Pump",
    value: "Mobile app",
    detail: "MVP to production",
  },
  {
    label: "App rating",
    value: "4.6 / 5",
    detail: "App Store and Android",
  },
  {
    label: "Collaboration",
    value: "Hardware team",
    detail: "Firmware, R&D, product",
  },
];

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
  },
  {
    label: "GitHub",
    href: profile.githubHref,
  },
  {
    label: "Download CV",
    href: profile.cvHref,
  },
];
