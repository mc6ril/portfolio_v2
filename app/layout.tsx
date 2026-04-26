import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Cyril Lesot - Mobile Product Engineer",
    template: "%s | Cyril Lesot",
  },
  description:
    "Mobile engineer focused on React Native, connected devices, BLE, production reliability, and clean product architecture.",
};

type RootLayoutProps = {
  children: ReactNode;
};

const RootLayout = ({
  children,
}: Readonly<RootLayoutProps>) => {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
};

export default RootLayout;
