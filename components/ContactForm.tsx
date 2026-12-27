"use client";

import { useState, FormEvent } from "react";
import styles from "./ContactForm.module.css";

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactForm({ locale = "en" }: { locale?: "en" | "de" }) {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      // Replace with your preferred email service (Resend, Formspree, etc.)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error();
      setState("success");
      form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="contact-name" className={styles.label}>
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          className={styles.input}
          placeholder={locale === "de" ? "Ihr Name" : "Your name"}
          required
          disabled={state === "loading"}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-email" className={styles.label}>
          {locale === "de" ? "E-Mail" : "Email"}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          className={styles.input}
          placeholder={locale === "de" ? "name@beispiel.de" : "you@example.com"}
          required
          disabled={state === "loading"}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message" className={styles.label}>
          {locale === "de" ? "Nachricht" : "Message"}
        </label>
        <textarea
          id="contact-message"
          name="message"
          className={styles.textarea}
          placeholder={locale === "de" ? "Wie kann ich Ihnen helfen?" : "What's on your mind?"}
          required
          disabled={state === "loading"}
        />
      </div>

      {state === "success" && (
        <p className={styles.success}>{locale === "de" ? "✓ Ihre Nachricht wurde gesendet. Vielen Dank für Ihre Kontaktaufnahme!" : "✓ Message sent — I'll be in touch soon!"}</p>
      )}
      {state === "error" && (
        <p className={styles.error}>{locale === "de" ? "Die Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut." : "Something went wrong. Please try again."}</p>
      )}

      <button
        type="submit"
        className={`btn btn-primary ${styles.submit}`}
        disabled={state === "loading"}
      >
        {state === "loading" ? (locale === "de" ? "Wird gesendet…" : "Sending…") : (locale === "de" ? "Nachricht senden →" : "Send Message →")}
      </button>
    </form>
  );
}
