import type { Metadata } from "next";
import styles from "@/app/about/page.module.css";

export const metadata: Metadata = {
  alternates: { languages: { en: "https://www.berliner.ink/about", de: "https://www.berliner.ink/de/about" } },
  title: "Über mich",
  description:
    "Bauingenieur mit über sieben Jahren Erfahrung im Wohnungsbau und in der städtischen Infrastruktur.",
};

const civilSkills = [
  "Großwohnungsbau",
  "Stahl- und Betonbau",
  "Qualitätskontrolle und Arbeitssicherheit",
  "Terminplanung",
  "Städtische Infrastruktur",
  "Kommunale Koordination",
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
            Ich bin <strong>Bauingenieur</strong> mit mehr als sieben Jahren praktischer Erfahrung in der Zusammenarbeit mit der <strong>Stadtverwaltung Mashhad</strong>. Als registriertes Mitglied der iranischen Organisation für Bauingenieurwesen habe ich mich im Laufe meiner beruflichen Tätigkeit vor allem auf die Leitung großer Bauprojekte im Wohnungsbau und in der Tragwerksplanung spezialisiert.
          </p>
          <p>
            Mein Schwerpunkt liegt in der ganzheitlichen Leitung großer Wohnbauprojekte, einschließlich Planung und Ausführung von Stahl- und Betonkonstruktionen. Dabei stehen Termintreue, Budgeteinhaltung sowie hohe Qualitäts- und Sicherheitsstandards im Mittelpunkt.
          </p>
          <p>
            Aktuell suche ich neue Möglichkeiten der Zusammenarbeit mit privaten Bauunternehmen, Projektentwicklern oder öffentlichen Einrichtungen. Ob bei der Leitung großer Wohnbauprojekte oder bei bedeutenden Infrastrukturvorhaben – ich möchte meine praktische Erfahrung in ein engagiertes Team einbringen.
          </p>

          {/* ── Education ───────────────────────────── */}
          <h2>Ausbildung</h2>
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
          <h2>Software und Werkzeuge</h2>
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
