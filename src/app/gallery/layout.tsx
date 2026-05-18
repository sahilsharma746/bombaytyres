import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | Bombay Tyres Service - Our Work & Vehicle Builds",
  description: "View our gallery of premium vehicle modifications, alloy upgrades, SUV builds, Jimny customizations, car audio installations & more at Bombay Tyres Service, Mandi HP.",
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
