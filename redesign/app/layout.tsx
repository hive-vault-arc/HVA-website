import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteInteractions } from "@/components/interactive/SiteInteractions";
import { SiteMotion } from "@/components/motion/SiteMotion";
import { SiteNavbar } from "@/components/layout/SiteNavbar";
import { HiveControls } from "@/components/interactive/HiveControls";
import "./inter-fonts.css";
import "./site.css";
import "./service-cards.css";
import "./responsive-visibility.css";
import "./testimonials.css";
import "./hva-palette.css";
import "./mega-navigation.css";
import "./projects.css";
import "./hive-controls.css";
import "./expertise-pages.css";
import "./home-sections.css";
import "../public/styles/hva-editorial.css";
import "./industry-detail.css";

export const metadata: Metadata = { title: "Hive Vault Arc | Digital Solutions", description: "H.V.A builds websites, applications, CRMs and automated workflows for businesses." };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><SiteNavbar />{children}<SiteInteractions /><SiteMotion /><HiveControls /></body></html>;
}
