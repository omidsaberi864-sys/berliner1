import Link from "next/link";
import { siteConfig } from "@/data/site";
import styles from "./Footer.module.css";

export default function Footer({ locale = "en" }: { locale?: "en" | "de" }) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          &copy; {year} {siteConfig.name}. {locale === "de" ? "Alle Rechte vorbehalten." : "All rights reserved."}
        </p>
        <div className={styles.socials}>
          {siteConfig.github && (
            <Link
              href={siteConfig.github}
              className={styles.social}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              GitHub
            </Link>
          )}
          {siteConfig.linkedin && (
            <Link
              href={siteConfig.linkedin}
              className={styles.social}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              LinkedIn
            </Link>
          )}
          <Link href={`mailto:${siteConfig.email}`} className={styles.social}>
            {locale === "de" ? "E-Mail" : "Email"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
