import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import { siteConfig } from "@/data/site";
export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: "Über 7 Jahre Erfahrung in der Realisierung großer Bau- und Infrastrukturprojekte.",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: siteConfig.name,
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="de">{children}</SiteLayout>;
}
