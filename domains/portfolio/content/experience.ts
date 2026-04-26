import type { Experience } from "@/domains/portfolio/core/portfolio.types";

export const experiences: Experience[] = [
  {
    company: "Perifit",
    role: "Mobile Developer",
    period: "2022 - Present",
    location: "Paris",
    summary:
      "Owned the mobile app side of a connected hardware product from MVP to production.",
    bullets: [
      "Built the BLE-connected Perifit Pump app for thousands of users.",
      "Implemented multi-device BLE flows, firmware updates, Firebase auth, remote config, and analytics.",
      "Worked closely with product, R&D, firmware, hardware, and a remote development team in Vietnam.",
      "Improved technical architecture and user experience through production feedback.",
    ],
    stack: ["React Native", "TypeScript", "Redux", "BLE", "Firebase", "Jest", "Reanimated"],
  },
  {
    company: "BocoloCo",
    role: "Front-end and Mobile Developer",
    period: "2021 - 2022",
    location: "Paris",
    summary:
      "Built dashboard, automation, and mobile features across React and Expo during a six-month internship.",
    bullets: [
      "Integrated activity dashboards with Recharts and MySQL data.",
      "Automated invoice sending through the Stripe API across front-end and back-end work.",
      "Modernized UI styling with Sass and updated existing code.",
      "Built mobile features in Expo, including image editing and PDF sending to a Bluetooth printer.",
    ],
    stack: ["React", "React Native", "Expo", "Stripe API", "Recharts", "MySQL", "Sass"],
  },
];
