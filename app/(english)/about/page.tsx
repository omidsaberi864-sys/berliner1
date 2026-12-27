import type { Metadata } from "next";
import styles from "@/app/about/page.module.css";

export const metadata: Metadata = {
  alternates: { languages: { en: "https://www.berliner.ink/about", de: "https://www.berliner.ink/de/about" } },
  title: "About",
  description:
    "Civil Engineer with 7+ years of experience in mass housing and urban infrastructure.",
};

const civilSkills = [
  "Mass Housing Development",
  "Steel & Concrete Structures",
  "Quality Control & Safety",
  "Project Scheduling",
  "Urban Infrastructure",
  "Municipal Coordination",
  "Structural Design",
  "Budget Management",
];

const itSkills = [
  "AutoCAD / Civil 3D",
  "Tekla Structures",
  "ETABS / SAP2000",
  "Primavera P6",
  "MS Project",
  "Revit / BIM",
  "Excel & Data Analysis",
  "MS Office Suite",
];

const languages = [
  { lang: "Persian", level: "Native" },
  { lang: "English", level: "Fluent" },
  { lang: "German", level: "Fluent" },
  { lang: "Turkish", level: "Fluent" },
];

export default function AboutPage() {
  return (
    <div className="container">
      <div className={styles.content}>

        {/* ── Bio ─────────────────────────────────── */}
        <h1 className="section-title">About Me</h1>
        <div className={styles.body}>
          <p>
            I&apos;m a <strong>Civil Engineer</strong> with more than 7 years of
            practical experience working with the{" "}
            <strong>Municipality of Mashhad</strong>. As a registered member of
            the Iranian Construction Engineering Organization, I&apos;ve spent most
            of my career managing large-scale construction projects,
            particularly in mass housing and structural engineering.
          </p>
          <p>
            My main expertise is in managing mass housing developments from
            start to finish — involving both design and execution of steel and
            concrete structures, always focusing on delivering on time, within
            budget, and to a high standard of quality and safety.
          </p>
          <p>
            Right now, I&apos;m looking for new opportunities to collaborate with
            private construction companies, development firms, or governmental
            organizations. Whether it&apos;s managing large housing projects or
            contributing to major infrastructure developments, I&apos;m eager to
            bring my hands-on experience to a dynamic team.
          </p>

          {/* ── Education ───────────────────────────── */}
          <h2>Education</h2>
          <p>
            🎓 <strong>Master&apos;s Degree</strong> — Civil Engineering
          </p>

          {/* ── Civil Engineering Skills ────────────── */}
          <h2>Civil Engineering</h2>
          <ul className={styles.skills}>
            {civilSkills.map((s) => (
              <li key={s} className="tag">{s}</li>
            ))}
          </ul>

          {/* ── IT & Software Skills ────────────────── */}
          <h2>Software & Tools</h2>
          <ul className={styles.skills}>
            {itSkills.map((s) => (
              <li key={s} className={`tag ${styles.tagIt}`}>{s}</li>
            ))}
          </ul>

          {/* ── Languages ───────────────────────────── */}
          <h2>Languages</h2>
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
