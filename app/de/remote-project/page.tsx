import type { Metadata } from "next";
import RemoteProjectForm from "@/components/RemoteProjectForm";

export const metadata: Metadata = {
  title: "Remote-Projekt anfragen",
  description: "CAD, BIM, Mengenermittlung, Terminplanung, Architekturplanung und Tragwerksberechnung anfragen.",
  alternates: { languages: { en: "https://www.berliner.ink/remote-project", de: "https://www.berliner.ink/de/remote-project" } },
};

export default function RemoteProjectPage() {
  return <RemoteProjectForm locale="de" />;
}
