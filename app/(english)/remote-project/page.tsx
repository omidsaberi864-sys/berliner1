import type { Metadata } from "next";
import RemoteProjectForm from "@/components/RemoteProjectForm";

export const metadata: Metadata = {
  title: "Request a project quote",
  description: "Remote civil engineering services: CAD drafting, BIM modelling, quantity take-off, construction scheduling, architectural design and structural analysis.",
  alternates: { languages: { en: "https://www.berliner.ink/remote-project", de: "https://www.berliner.ink/de/remote-project" } },
};

export default function RemoteProjectPage() {
  return <RemoteProjectForm locale="en" />;
}
