import type { Project } from "@/lib/types";

export const projectsDe: Project[] = [
  {
    id: "golbahar-residential",
    title: "Satellitenstadt Golbahar – Wohnbauprojekt mit 3.700 Wohneinheiten",
    description: "Tätigkeit als Projektleiter und leitender Bauüberwacher bei einem der größten Wohnbauprojekte der Region. Koordination von Bauunternehmen, Fachplanern und Behörden über den gesamten Projektzyklus – von der Tragwerksplanung bis zur abschließenden Übergabe.",
    tags: ["Wohnungsbau", "Projektmanagement", "Betonbau", "Stahlbau", "Behördenkoordination"],
    featured: true,
  },
  {
    id: "mashhad-metro",
    title: "Metro Mashhad – Linien 3 und 4",
    description: "Bauüberwachung im Bereich städtischer Verkehrsinfrastruktur in einer der verkehrsreichsten Städte Irans. Verantwortlich für Qualitätskontrolle, Einhaltung der Arbeitsschutzvorschriften und Baustellenkoordination bei komplexen unterirdischen und oberirdischen Streckenabschnitten im laufenden Stadtbetrieb.",
    tags: ["Städtische Infrastruktur", "U-Bahn-Systeme", "Qualitätskontrolle", "Bauüberwachung"],
    featured: true,
  },
  {
    id: "mashhad-municipality",
    title: "Stadtverwaltung Mashhad – Bauingenieurprojekte",
    description: "Über sieben Jahre Zusammenarbeit mit der Stadtverwaltung Mashhad an verschiedenen Tragwerks- und Infrastrukturprojekten. Einsatz von Fachkenntnissen in Terminplanung, Budgetierung, Arbeitssicherheit und technischer Bauüberwachung bei mehreren parallel laufenden Projekten.",
    tags: ["Kommunale Bauprojekte", "Tragwerksplanung", "Terminplanung", "Budgetmanagement"],
    featured: false,
  },
];

export const featuredProjectsDe = projectsDe.filter((project) => project.featured);
