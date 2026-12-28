import Image from "next/image";
import styles from "./MetroGallery.module.css";

const photos = [
  { file: "07-Station-excavation.jpg", en: "Station excavation and temporary support", de: "Baugrubenaushub und temporäre Abstützung" },
  { file: "09-Reinforcement.jpg", en: "Reinforcement work", de: "Bewehrungsarbeiten" },
  { file: "08-Station-structure.jpg", en: "Station structure under construction", de: "Stationsbauwerk im Bau" },
  { file: "06-Tunnel-portal.jpg", en: "Tunnel portal and construction works", de: "Tunnelportal und Bauarbeiten" },
  { file: "04-Precast-segments.jpg", en: "Precast concrete tunnel segments", de: "Betonfertigteile für den Tunnelausbau" },
  { file: "03-Tunnel-lining.jpg", en: "Tunnel lining with concrete segments", de: "Tunnelausbau mit Betontübbingen" },
  { file: "05-Construction-train.jpg", en: "Rail-mounted construction equipment", de: "Schienengebundene Baustellentechnik" },
];

export default function MetroGallery({ locale }: { locale: "en" | "de" }) {
  return (
    <section id="mashhad-metro-gallery" className={styles.section} aria-labelledby="metro-gallery-title">
      <h2 className="section-title" id="metro-gallery-title">
        {locale === "de" ? "Metro Mashhad – Baudokumentation der Linie 2" : "Mashhad Metro – Line 2 construction gallery"}
      </h2>
      <div className={styles.grid}>
        {photos.map((photo) => {
          const src = "/projects/mashhad-metro/" + photo.file;
          return (
            <figure key={photo.file} className={styles.figure}>
              <a className={styles.imageLink} href={src} target="_blank" rel="noopener noreferrer">
                <Image src={src} alt={photo[locale]} width={1200} height={800} sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" className={styles.image} />
              </a>
              <figcaption>{photo[locale]}</figcaption>
            </figure>
          );
        })}
      </div>
      <p className={styles.credit}>
        {locale === "de" ? "Bildquelle (Januar 2015): " : "Photo source (January 2015): "}
        <a href="https://www.uskowioniran.com/2015/01/progress-mashhad-urban-railway-line-2.html" target="_blank" rel="noopener noreferrer">Mohammad Zaernia / news.mashhad.ir</a>
      </p>
    </section>
  );
}
