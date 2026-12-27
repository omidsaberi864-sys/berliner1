import type { Project } from "@/lib/types";

export const projectsDe: Project[] = [
  {
    id: "golbahar-residential",
    title: "Satellitenstadt Golbahar – Wohnungsbauprojekt mit 3.700 Wohneinheiten",
    description: "Tätigkeit als Projektleiter und leitender Bauüberwacher bei einem der größten Wohnungsbauprojekte der Region. Koordination von ausführenden Unternehmen, Fachplanern und Behörden über alle Projektphasen hinweg – von der Tragwerksplanung bis zur abschließenden Projektübergabe.",
    tags: ["Wohnungsbau", "Projektmanagement", "Betonbau", "Stahlbau", "Koordination mit Behörden"],
    featured: true,
  },
  {
    id: "mashhad-metro",
    title: "Metro Mashhad – Linien 3 und 4",
    description: "Bauüberwachung bei einem städtischen U-Bahn-Projekt in einer der verkehrsreichsten Städte Irans. Verantwortlich für die Qualitätskontrolle, die Einhaltung der Arbeitsschutzvorschriften und die Baustellenkoordination an komplexen unter- und oberirdischen Streckenabschnitten unter laufenden städtischen Verkehrsbedingungen.",
    tags: ["Städtische Infrastruktur", "U-Bahn-Systeme", "Qualitätskontrolle", "Bauüberwachung"],
    featured: true,
  },
  {
    id: "mashhad-municipality",
    title: "Stadtverwaltung Mashhad – Bau- und Infrastrukturprojekte",
    description: "Über sieben Jahre Zusammenarbeit mit der Stadtverwaltung Mashhad an verschiedenen Projekten im konstruktiven Ingenieurbau und Infrastrukturbau. Einsatz von Fachkenntnissen in der Terminplanung, Kostenplanung, Arbeitssicherheit und technischen Bauüberwachung bei mehreren parallel laufenden Bauvorhaben.",
    tags: ["Kommunale Bauprojekte", "Tragwerksplanung", "Terminplanung", "Budgetmanagement"],
    featured: false,
  },
];

export const featuredProjectsDe = projectsDe.filter((project) => project.featured);
