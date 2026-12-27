import type { Metadata } from "next";
import RemoteProjectForm from "@/components/RemoteProjectForm";

export const metadata: Metadata = {
  title: "Projektanfrage stellen",
  description: "Ingenieur- und Planungsleistungen anfragen: CAD-Bauzeichnungen, BIM-Modellierung, Mengenermittlung, Bauablaufplanung, Architekturentwurf und statische Berechnung.",
  alternates: { languages: { en: "https://www.berliner.ink/remote-project", de: "https://www.berliner.ink/de/remote-project" } },
};

export default function RemoteProjectPage() {
  return <RemoteProjectForm locale="de" />;
}
