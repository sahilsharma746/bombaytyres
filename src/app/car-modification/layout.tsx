import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Car Modification | BTS Customs - Bombay Tyres Service, Mandi HP",
  description: "Professional car modification & customization in Mandi, Himachal Pradesh. BTS Customs - body kits, bumpers, grills, audio systems, lighting upgrades, interior mods. Since 1989.",
};

export default function CarModLayout({ children }: { children: React.ReactNode }) {
  return children;
}
