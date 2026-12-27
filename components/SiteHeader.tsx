"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteHeader.module.css";

export default function SiteHeader({ locale = "en" }: { locale?: "en" | "de" }) {
  const pathname = usePathname();
  const englishPath = locale === "de" ? pathname.replace(/^\/de(?=\/|$)/, "") || "/" : pathname;
  const germanPath = englishPath === "/" ? "/de" : "/de" + englishPath;
  const prefix = locale === "de" ? "/de" : "";
  const nav = locale === "de"
    ? [["Startseite", "/"], ["Über mich", "/about"], ["Projekte", "/projects"], ["Remote-Projekte", "/remote-project"], ["Kontakt", "/contact"]]
    : [["Home", "/"], ["About", "/about"], ["Projects", "/projects"], ["Remote services", "/remote-project"], ["Contact", "/contact"]];
  return (
    <header className={styles.header} aria-label={locale === "de" ? "Seitenkopf" : "Site header"}>
      <div className={styles.inner}>
        <Link href={prefix || "/"} className={styles.name}>Omid Saberi<span>.</span></Link>
        <nav className={styles.nav} aria-label={locale === "de" ? "Hauptnavigation" : "Main navigation"}>
          {nav.map(([label, path]) => <Link key={path} href={path === "/" ? prefix || "/" : prefix + path} aria-current={englishPath === path ? "page" : undefined}>{label}</Link>)}
        </nav>
        <nav className={styles.languages} aria-label={locale === "de" ? "Sprache auswählen" : "Choose language"}>
          <Link href={englishPath} lang="en" hrefLang="en" aria-label="English" aria-current={locale === "en" ? "page" : undefined}>EN</Link>
          <Link href={germanPath} lang="de" hrefLang="de" aria-label="Deutsch" aria-current={locale === "de" ? "page" : undefined}>DE</Link>
        </nav>
      </div>
    </header>
  );
}
