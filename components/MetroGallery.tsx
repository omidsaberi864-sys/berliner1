"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import styles from "./MetroGallery.module.css";

const base = "/projects/mashhad-metro/";
const photos = [
  { file: "07-Station-excavation.jpg", en: "Station excavation and temporary support", de: "Baugrubenaushub und temporäre Abstützung" },
  { file: "09-Reinforcement.jpg", en: "Reinforcement work", de: "Bewehrungsarbeiten" },
  { file: "08-Station-structure.jpg", en: "Station structure under construction", de: "Stationsbauwerk im Bau" },
  { file: "06-Tunnel-portal.jpg", en: "Tunnel portal and construction works", de: "Tunnelportal und Bauarbeiten" },
  { file: "04-Precast-segments.jpg", en: "Precast concrete tunnel segments", de: "Betonfertigteile für den Tunnelausbau" },
  { file: "03-Tunnel-lining.jpg", en: "Tunnel lining with concrete segments", de: "Tunnelausbau mit Betontübbingen" },
  { file: "05-Construction-train.jpg", en: "Rail-mounted construction equipment", de: "Schienengebundene Baustellentechnik" },
];

const copy = {
  en: { cta: "View construction photos", title: "Mashhad Metro · Line 2", close: "Close gallery", previous: "Previous photo", next: "Next photo", source: "Photo source (January 2015): ", photo: "Photo", motion: "Illustrative metro animation" },
  de: { cta: "Baustellenfotos ansehen", title: "Metro Mashhad · Linie 2", close: "Galerie schließen", previous: "Vorheriges Foto", next: "Nächstes Foto", source: "Bildquelle (Januar 2015): ", photo: "Foto", motion: "Illustrative Metro-Animation" },
};

export default function MetroGallery({ locale }: { locale: "en" | "de" }) {
  const t = copy[locale];
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const current = photos[index];

  function step(delta: number) {
    setIndex((previous) => (previous + delta + photos.length) % photos.length);
  }

  function show() {
    if (!dialog.current?.open) {
      setIndex(0);
      setOpen(true);
      dialog.current?.showModal();
    }
  }

  return (
    <div className={styles.gallery}>
      <button type="button" ref={trigger} className={styles.preview} onClick={show} aria-haspopup="dialog" aria-controls={id}>
        <span className={styles.tunnel} aria-hidden="true">
          <span className={styles.rail} />
          <span className={styles.train}>
            <Image src={base + "metro-motion.webp"} alt="" width={1600} height={234} unoptimized className={styles.trainImage} />
          </span>
          <span className={styles.vignette} />
        </span>
        <span className={styles.cta}>
          <span>{t.cta} <span className={styles.count}>· {photos.length}</span></span>
          <span className={styles.arrow} aria-hidden="true">↗</span>
        </span>
      </button>

      <dialog
        ref={dialog}
        id={id}
        className={styles.dialog}
        aria-labelledby={id + "-title"}
        onClose={() => { setOpen(false); trigger.current?.focus(); }}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
        }}
      >
        {open && (
          <div className={styles.panel}>
            <header className={styles.header}>
              <h2 id={id + "-title"}>{t.title}</h2>
              <button className={styles.close} type="button" aria-label={t.close} onClick={() => dialog.current?.close()}>×</button>
            </header>
            <div className={styles.stage}>
              <Image
                key={current.file}
                src={base + current.file}
                alt={current[locale]}
                width={1200}
                height={800}
                sizes="(max-width: 800px) 95vw, 950px"
                className={styles.currentPhoto}
                loading="eager"
              />
              <button type="button" className={styles.prev} aria-label={t.previous} onClick={() => step(-1)}>‹</button>
              <button type="button" className={styles.next} aria-label={t.next} onClick={() => step(1)}>›</button>
            </div>
            <div className={styles.caption} aria-live="polite">
              <span>{current[locale]}</span><span>{index + 1} / {photos.length}</span>
            </div>
            <div className={styles.thumbs}>
              {photos.map((photo, i) => (
                <button key={photo.file} type="button" onClick={() => setIndex(i)} className={styles.thumb} aria-current={index === i ? "true" : undefined} aria-label={t.photo + " " + (i + 1) + ": " + photo[locale]}>
                  <Image src={base + photo.file} alt="" width={120} height={80} sizes="100px" />
                </button>
              ))}
            </div>
            <p className={styles.credit}>{t.source}<a href="https://www.uskowioniran.com/2015/01/progress-mashhad-urban-railway-line-2.html" target="_blank" rel="noopener noreferrer">Mohammad Zaernia / news.mashhad.ir</a></p>
          </div>
        )}
      </dialog>
    </div>
  );
}
