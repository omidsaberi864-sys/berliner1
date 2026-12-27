import type { Metadata } from "next";
import PortfolioHome from "@/components/PortfolioHome";
export const metadata: Metadata = {
  title: "Civil Engineer & Project Manager",
  alternates: { languages: { en: "https://www.berliner.ink/", de: "https://www.berliner.ink/de" } }
};
export default function HomePage() { return <PortfolioHome locale="en" />; }
