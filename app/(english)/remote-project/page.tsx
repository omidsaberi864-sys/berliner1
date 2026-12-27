import type { Metadata } from "next";
import RemoteProjectForm from "@/components/RemoteProjectForm";

export const metadata: Metadata = {
  title: "Request a remote project",
  description: "Request CAD, BIM, cost estimation, scheduling, architectural design and structural calculation services.",
  alternates: { languages: { en: "https://www.berliner.ink/remote-project", de: "https://www.berliner.ink/de/remote-project" } },
};

export default function RemoteProjectPage() {
  return <RemoteProjectForm locale="en" />;
}
