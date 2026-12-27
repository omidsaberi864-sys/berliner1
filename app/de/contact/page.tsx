import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/data/site";
import styles from "@/app/contact/page.module.css";

export const metadata: Metadata = {
  alternates: { languages: { en: "https://www.berliner.ink/contact", de: "https://www.berliner.ink/de/contact" } },
  title: "Kontakt",
  description: "Kontakt aufnehmen.",
};

export default function ContactPage() {
  return (
    <div className="container">
      <div className={styles.layout}>
        <div className={styles.info}>
          <h1 className="section-title">Kontakt aufnehmen</h1>
          <p className="section-sub" style={{ marginTop: "0.75rem" }}>
            Sie suchen einen erfahrenen Bauingenieur oder Projektleiter für Ihre Bau- oder Infrastrukturprojekte? Ich freue mich auf Ihre Kontaktaufnahme.
          </p>
          <a href={`mailto:${siteConfig.email}`} className={styles.email}>
            {siteConfig.email}
          </a>
        </div>
        <div className={styles.formWrap}>
          <ContactForm locale="de" />
        </div>
      </div>
    </div>
  );
}
