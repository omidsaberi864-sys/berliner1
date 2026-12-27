"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteHeader.module.css";

export default function SiteHeader({ locale = "en" }: { locale?: "en" | "de" }) {
  const pathname = usePathname();
  const englishPath = locale === "de" ? pathname.replace(/^\/de(?=\/|$)/, "") || "/" : pathname;
  const germanPath = englishPath === "/" ? "/de" : "/de" + englishPath;
  return (
    <header className={styles.header} aria-label={locale === "de" ? "Seitenkopf" : "Site header"}>
      <Link href={locale === "de" ? "/de" : "/"} className={styles.name} aria-label="Omid Saberi">
        Omid Saberi
      </Link>
      <nav className={styles.languages} aria-label={locale === "de" ? "Sprache auswählen" : "Choose language"}>
        <Link href={englishPath} lang="en" hrefLang="en" aria-label="English" aria-current={locale === "en" ? "page" : undefined}>EN</Link>
        <Link href={germanPath} lang="de" hrefLang="de" aria-label="Deutsch" aria-current={locale === "de" ? "page" : undefined}>DE</Link>
      </nav>
    </header>
  );
}
