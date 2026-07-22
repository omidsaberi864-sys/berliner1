import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header} aria-label="Site header">
      <span className={styles.name} aria-label="Omid Saberi">
        Omid Saberi
      </span>
    </header>
  );
}
