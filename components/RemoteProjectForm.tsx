"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import styles from "./RemoteProjectForm.module.css";

const services = [
  { id: "autocad", en: "CAD drafting and construction drawings (AutoCAD)", de: "CAD-Bauzeichnungen und Detailpläne (AutoCAD)" },
  { id: "revit", en: "BIM modelling and drawing production (Revit)", de: "BIM-Modellierung und Planerstellung (Revit)" },
  { id: "estimate", en: "Quantity take-off and construction cost estimating", de: "Mengenermittlung und Baukostenschätzung" },
  { id: "msproject", en: "Construction planning and scheduling (MS Project)", de: "Bauablauf- und Terminplanung (MS Project)" },
  { id: "architecture", en: "Architectural design and drawings", de: "Architekturentwurf und Planerstellung" },
  { id: "facade", en: "Architectural façade design", de: "Fassadenentwurf und -gestaltung" },
  { id: "concrete", en: "Structural analysis and design – reinforced concrete", de: "Statische Berechnung und Bemessung im Stahlbetonbau" },
  { id: "steel", en: "Structural analysis and design – steel structures", de: "Statische Berechnung und Bemessung im Stahlbau" },
] as const;

const translations = {
  en: {
    back: "Back to home", title: "Request a project quote",
    intro: "Request remote civil engineering and design services. I will review your project requirements and prepare a tailored quotation and delivery schedule.",
    select: "Required services", selectHelp: "Select one or more services.",
    noService: "Please select at least one service.",
    name: "Name / company", email: "Your email address", description: "Project description",
    descriptionHint: "Include the project location, scope, dimensions and any relevant requirements.",
    deadline: "Preferred delivery date (optional)", attachments: "Project documents",
    attachmentHelp: "You can attach PDF, DWG, RVT or other relevant project files in your email application before sending.",
    process: "How it works", steps: ["Choose your services and describe the project.", "Open your prepared email and attach any relevant files.", "Send the email to request an individual quotation."],
    submit: "Open project inquiry in email", copy: "Copy inquiry", copied: "Inquiry copied.",
    copyError: "Copying was unavailable. Please open your email application using the main button.",
    opened: "Your email draft is ready to open. Add any attachments and send it from your email application.",
    deliveryNote: "Your request is sent only when you send the email. The form does not upload or store your project files.",
    scope: "Project scope, deliverables and applicable technical standards will be agreed individually.",
    subject: "Remote project inquiry", servicesLabel: "Services", deadlineLabel: "Preferred delivery date", unspecified: "To be agreed",
  },
  de: {
    back: "Zur Startseite", title: "Projektanfrage stellen",
    intro: "Fragen Sie Ingenieur- und Planungsleistungen zur ortsunabhängigen Bearbeitung an. Ich prüfe Ihre Projektanforderungen und erstelle Ihnen ein individuelles Angebot mit Kosten und Liefertermin.",
    select: "Gewünschte Leistungen", selectHelp: "Wählen Sie eine oder mehrere Leistungen aus.",
    noService: "Bitte wählen Sie mindestens eine Leistung aus.",
    name: "Name / Unternehmen", email: "Ihre E-Mail-Adresse", description: "Projektbeschreibung",
    descriptionHint: "Nennen Sie den Projektstandort, den Leistungsumfang, die Abmessungen und relevante Anforderungen.",
    deadline: "Gewünschter Liefertermin (optional)", attachments: "Projektunterlagen",
    attachmentHelp: "PDF-, DWG-, RVT- und weitere relevante Projektdateien können Sie vor dem Versand direkt in Ihrem E-Mail-Programm anhängen.",
    process: "So funktioniert es", steps: ["Leistungen auswählen und das Projekt beschreiben.", "Vorbereitete E-Mail öffnen und bei Bedarf Dateien anhängen.", "E-Mail senden und ein individuelles Angebot anfragen."],
    submit: "Projektanfrage per E-Mail öffnen", copy: "Anfrage kopieren", copied: "Anfrage kopiert.",
    copyError: "Kopieren war nicht möglich. Bitte öffnen Sie Ihr E-Mail-Programm über die Hauptschaltfläche.",
    opened: "Ihre E-Mail-Anfrage ist vorbereitet. Fügen Sie bei Bedarf Anhänge hinzu und senden Sie die E-Mail über Ihr E-Mail-Programm.",
    deliveryNote: "Ihre Anfrage wird erst durch den Versand der E-Mail übermittelt. Das Formular lädt keine Projektdateien hoch und speichert diese nicht.",
    scope: "Leistungsumfang, Arbeitsergebnisse und anwendbare technische Normen werden individuell vereinbart.",
    subject: "Remote-Projektanfrage", servicesLabel: "Leistungen", deadlineLabel: "Gewünschter Liefertermin", unspecified: "Nach Vereinbarung",
  },
};

export default function RemoteProjectForm({ locale }: { locale: "en" | "de" }) {
  const t = translations[locale];
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [serviceError, setServiceError] = useState(false);
  const [status, setStatus] = useState("");

  function inquiryText() {
    return [
      t.subject,
      "",
      t.name + ": " + name.trim(),
      t.email + ": " + email.trim(),
      t.servicesLabel + ":",
      ...services.filter(service => selected.includes(service.id)).map(service => "- " + service[locale]),
      "",
      t.description + ":",
      description.trim(),
      "",
      t.deadlineLabel + ": " + (deadline || t.unspecified),
    ].join("\r\n");
  }

  function validateServices() {
    const valid = selected.length > 0;
    setServiceError(!valid);
    if (!valid) document.getElementById("remote-service-autocad")?.focus();
    return valid;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateServices()) return;
    const subject = encodeURIComponent(t.subject);
    const body = encodeURIComponent(inquiryText());
    setStatus(t.opened);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }

  async function copyInquiry(event: React.MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (!form?.reportValidity() || !validateServices()) return;
    try {
      await navigator.clipboard.writeText(inquiryText());
      setStatus(t.copied);
    } catch {
      setStatus(t.copyError);
    }
  }

  return (
    <section className={styles.page}>
      <div className={styles.inner}>
        <a className={styles.back} href={locale === "de" ? "/de" : "/"}>← {t.back}</a>
        <div className={styles.layout}>
          <aside className={styles.intro}>
            <h1>{t.title}</h1>
            <p>{t.intro}</p>
            <div className={styles.process}>
              <h2>{t.process}</h2>
              <ol>{t.steps.map(step => <li key={step}>{step}</li>)}</ol>
            </div>
            <p className={styles.scope}>{t.scope}</p>
            <a className={styles.email} href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </aside>
          <form className={styles.form} onSubmit={handleSubmit}>
            <fieldset className={styles.fieldset}>
              <legend>{t.select}</legend>
              <p className={styles.hint}>{t.selectHelp}</p>
              <div className={styles.serviceGrid}>
                {services.map(service => (
                  <label key={service.id} className={styles.option}>
                    <input id={"remote-service-" + service.id} type="checkbox" checked={selected.includes(service.id)}
                      onChange={event => {
                        setSelected(previous => event.target.checked ? [...previous, service.id] : previous.filter(id => id !== service.id));
                        setServiceError(false);
                      }} />
                    <span>{service[locale]}</span>
                  </label>
                ))}
              </div>
              {serviceError && <p className={styles.error} role="alert">{t.noService}</p>}
            </fieldset>
            <div className={styles.fields}>
              <label>{t.name}<input required name="name" autoComplete="name" maxLength={120} value={name} onChange={event => setName(event.target.value)} /></label>
              <label>{t.email}<input required type="email" name="email" autoComplete="email" maxLength={254} value={email} onChange={event => setEmail(event.target.value)} /></label>
            </div>
            <label className={styles.field}>{t.description}
              <textarea required name="description" rows={5} maxLength={1500} value={description} onChange={event => setDescription(event.target.value)} aria-describedby="description-hint" />
              <span id="description-hint" className={styles.hint}>{t.descriptionHint}</span>
            </label>
            <label className={styles.field}>{t.deadline}<input type="date" name="deadline" value={deadline} onChange={event => setDeadline(event.target.value)} /></label>
            <div className={styles.attachments}><h2>{t.attachments}</h2><p>{t.attachmentHelp}</p><div className={styles.fileTypes}><span>PDF</span><span>DWG</span><span>RVT</span></div></div>
            <div className={styles.actionRow}>
              <button type="submit" className={styles.submit}>{t.submit} <span aria-hidden="true">↗</span></button>
              <button type="button" className={styles.copy} onClick={copyInquiry}>{t.copy}</button>
            </div>
            <p className={styles.hint}>{t.deliveryNote}</p>
            {status && <p className={styles.status} role="status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
