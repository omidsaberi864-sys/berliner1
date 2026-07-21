import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/data/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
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
            Have a project in mind or just want to say hello? I&apos;d love to hear from you.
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
