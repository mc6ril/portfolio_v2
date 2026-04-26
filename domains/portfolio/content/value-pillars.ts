import type { ValuePillar } from "@/domains/portfolio/core/portfolio.types";

export const valuePillars: ValuePillar[] = [
  {
    title: "React Native apps",
    description:
      "Build and maintain production mobile apps with TypeScript, from product screens to release fixes.",
    proofPoints: ["Perifit Pump from MVP to production", "Redux, Reanimated, Jest", "iOS and Android app flows"],
  },
  {
    title: "Connected products",
    description:
      "Handle the parts that break in real life: pairing, sync, firmware updates, and app/device recovery.",
    proofPoints: ["Bluetooth Low Energy", "Two-device connection flows", "Firmware update paths"],
  },
  {
    title: "Product delivery",
    description:
      "Work with product, firmware, hardware, and data to improve the app after it reaches users.",
    proofPoints: ["Firebase auth, config, analytics", "Production issue debugging", "UX improvements from feedback"],
  },
];
