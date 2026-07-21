import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about who I am and what I do.",
};

export default function AboutPage() {
  return (
    <div className="container">
      <div className={styles.content}>
        <h1 className="section-title">About Me</h1>
        <div className={styles.body}>
          <p>
            Hi, I&apos;m <strong>Your Name</strong> — a developer passionate about building
            clean, performant web experiences. I work across the stack and care deeply
            about the details.
          </p>
          <p>
            I believe great software is invisible: it just works, feels right, and
            gets out of the user&apos;s way.
          </p>
          <h2>Skills</h2>
          <ul className={styles.skills}>
            {["TypeScript", "React / Next.js", "Node.js", "CSS", "PostgreSQL", "Docker"].map(
              (skill) => (
                <li key={skill} className="tag">
                  {skill}
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
