import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/data/site";
import styles from "@/app/contact/page.module.css";

export const metadata: Metadata = {
  alternates: { languages: { en: "https://www.berliner.ink/contact", de: "https://www.berliner.ink/de/contact" } },
  title: "Contact",
  description: "Get in touch.",
};

export default function ContactPage() {
  return (
    <div className="container">
      <div className={styles.layout}>
        <div className={styles.info}>
          <h1 className="section-title">Get in Touch</h1>
          <p className="section-sub" style={{ marginTop: "0.75rem" }}>
            Looking to collaborate on construction, infrastructure, or development projects? I&apos;d love to connect.
          </p>
          <a href={`mailto:${siteConfig.email}`} className={styles.email}>
            {siteConfig.email}
          </a>
        </div>
        <div className={styles.formWrap}>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
