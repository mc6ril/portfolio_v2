import type { Project } from "@/domains/portfolio/core/portfolio.types";

export const perifitPumpProject: Project = {
  slug: "perifit-pump",
  title: "Perifit Pump",
  eyebrow: "Flagship connected product",
  role: "Mobile Developer at Perifit",
  summary:
    "Mobile app for a connected product controlled with Bluetooth Low Energy.",
  highlights: [
    {
      label: "Ownership",
      value: "MVP to production",
      detail: "From MVP to production",
    },
    {
      label: "Connectivity",
      value: "BLE",
      detail: "Multi-device sessions",
    },
    {
      label: "Trust",
      value: "4.6 / 5",
      detail: "App Store and Android",
    },
  ],
  story: [
    {
      title: "The product",
      body: "Perifit Pump is a real connected product. The mobile app is not just an interface: it has to pair with the device, keep state in sync, guide the user, and stay reliable when Bluetooth is not.",
      points: [
        "Mobile app for iOS and Android",
        "Several thousand users",
        "4.6 rating on App Store and Android",
      ],
    },
    {
      title: "My role",
      body: "I worked on the app from MVP to production. The core work was mobile delivery, BLE flows, firmware updates, Firebase integration, and production fixes.",
      points: [
        "Built the React Native app from MVP to production",
        "Implemented two-device BLE connection flows",
        "Integrated Firebase auth, remote config, and analytics",
      ],
    },
    {
      title: "What was hard",
      body: "The difficult part was not one big feature. It was making a phone, an app, firmware, and hardware behave consistently in real user conditions.",
      points: [
        "Bluetooth instability across phones and OS states",
        "Recovery when the app or device state changed mid-session",
        "Firmware update edge cases where failure had to be handled clearly",
      ],
    },
    {
      title: "Result",
      body: "The app reached production and is used by real customers. It also gave me strong experience working across mobile, firmware, hardware, product, and support.",
      points: [
        "Production app used daily",
        "Improved reliability on critical connected-device flows",
        "Daily collaboration with product, firmware, hardware, R&D, and a remote development team",
      ],
    },
  ],
  discussionTopics: [
    "How to debug a bug that can come from the app, the phone, the device, or firmware.",
    "How to design recovery states for Bluetooth and firmware update flows.",
    "How to work with firmware and hardware teams when the app is only one part of the product.",
  ],
  screenshots: [
    {
      src: "/projects/pump/pump_session.webp",
      alt: "Perifit Pump mobile app session screen",
      caption: "Session",
      orientation: "portrait",
    },
    {
      src: "/projects/pump/pump_programs.webp",
      alt: "Perifit Pump mobile app programs screen",
      caption: "Programs",
      orientation: "square",
    },
    {
      src: "/projects/pump/pump_historic.webp",
      alt: "Perifit Pump mobile app history screen",
      caption: "History",
      orientation: "portrait",
    },
    {
      src: "/projects/pump/pump_advices.webp",
      alt: "Perifit Pump mobile app advice screen",
      caption: "Advice",
      orientation: "square",
    },
  ],
  stack: ["React Native", "TypeScript", "Redux", "BLE", "Firebase", "Jest", "Reanimated"],
  links: [],
};
