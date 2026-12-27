import type { Metadata } from "next";
import styles from "@/app/about/page.module.css";

export const metadata: Metadata = {
  alternates: { languages: { en: "https://www.berliner.ink/about", de: "https://www.berliner.ink/de/about" } },
  title: "Über mich",
  description:
    "Bauingenieur mit über sieben Jahren Erfahrung im Wohnungsbau und in der städtischen Infrastruktur.",
};

const civilSkills = [
  "Große Wohnungsbauprojekte",
  "Stahl- und Betonbau",
  "Qualitätskontrolle und Arbeitssicherheit",
  "Terminplanung",
  "Städtische Infrastruktur",
  "Koordination mit kommunalen Behörden",
  "Tragwerksplanung",
  "Budgetmanagement",
];

const itSkills = [
  "AutoCAD / Civil 3D",
  "Tekla Structures",
  "ETABS / SAP2000",
  "Primavera P6",
  "MS Project",
  "Revit / BIM",
  "Excel und Datenanalyse",
  "MS Office",
];

const languages = [
  { lang: "Persisch", level: "Muttersprache" },
  { lang: "Englisch", level: "Fließend" },
  { lang: "Deutsch", level: "Fließend" },
  { lang: "Türkisch", level: "Fließend" },
];

export default function AboutPage() {
  return (
    <div className="container">
      <div className={styles.content}>

        {/* ── Bio ─────────────────────────────────── */}
        <h1 className="section-title">Über mich</h1>
        <div className={styles.body}>
          <p>
            Als <strong>Bauingenieur</strong> verfüge ich über mehr als sieben Jahre Berufserfahrung in der Zusammenarbeit mit der <strong>Stadtverwaltung Mashhad</strong>. Als registriertes Mitglied der iranischen Organisation für Bauingenieurwesen habe ich mich insbesondere auf die Leitung großer Wohnungsbauprojekte und die Tragwerksplanung spezialisiert.
          </p>
          <p>
            Mein fachlicher Schwerpunkt liegt in der Leitung großer Wohnungsbauprojekte – von der Planung bis zur Ausführung von Stahl- und Betonkonstruktionen. Dabei lege ich besonderen Wert auf die Einhaltung von Terminen, Kostenrahmen sowie Qualitäts- und Sicherheitsstandards.
          </p>
          <p>
            Ich suche neue berufliche Herausforderungen bei Bauunternehmen, Projektentwicklern oder öffentlichen Einrichtungen. Meine praktische Erfahrung im Wohnungs- und Infrastrukturbau möchte ich gezielt in anspruchsvolle Projekte und in die Zusammenarbeit mit interdisziplinären Teams einbringen.
          </p>

          {/* ── Education ───────────────────────────── */}
          <h2>Studium</h2>
          <p>
            🎓 <strong>Masterabschluss</strong> – Bauingenieurwesen
          </p>

          {/* ── Civil Engineering Skills ────────────── */}
          <h2>Bauingenieurwesen</h2>
          <ul className={styles.skills}>
            {civilSkills.map((s) => (
              <li key={s} className="tag">{s}</li>
            ))}
          </ul>

          {/* ── IT & Software Skills ────────────────── */}
          <h2>Softwarekenntnisse</h2>
          <ul className={styles.skills}>
            {itSkills.map((s) => (
              <li key={s} className={`tag ${styles.tagIt}`}>{s}</li>
            ))}
          </ul>

          {/* ── Languages ───────────────────────────── */}
          <h2>Sprachen</h2>
          <ul className={styles.languages}>
            {languages.map(({ lang, level }) => (
              <li key={lang} className={styles.langItem}>
                <span className={styles.langName}>{lang}</span>
                <span className={styles.langLevel}>{level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
