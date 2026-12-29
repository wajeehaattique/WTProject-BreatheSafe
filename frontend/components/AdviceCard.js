"use client";

import { useState } from "react";
import styles from "./AdviceCard.module.css";

// The word shown for each level, so the answer never depends on colour alone.
const LEVEL_WORDS = {
  safe: "Safe",
  careful: "Be careful",
  avoid: "Avoid",
};

// The lines that draw each icon, on a 24 by 24 grid.
const LEVEL_ICONS = {
  // Circle with a tick
  safe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M7.5 12.5l3 3 6-6.5" />
    </>
  ),
  // Triangle with an exclamation mark
  careful: (
    <>
      <path d="M12 3L2 21h20L12 3z" />
      <path d="M12 10v5M12 18v.01" />
    </>
  ),
  // Circle with a cross
  avoid: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" />
    </>
  ),
};

// aria-hidden: screen readers already get the word next to the icon.
function LevelIcon({ level }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {LEVEL_ICONS[level]}
    </svg>
  );
}

// Turns a value like "outdoor_work" into "Outdoor work".
function toReadableText(value) {
  const text = value.replaceAll("_", " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const HEALTH_NOTE =
  "General information only. Ask a doctor about your own health.";

// The backend's message for these people can name their health condition.
const PRIVATE_PERSONS = ["asthma", "heart"];

// Makes the text to copy. It never includes the person.
function getCopyText(data, person) {
  const { level, title, message } = data.advice;

  const lines = [
    data.source === "sample" && "Sample data, not real",
    `${data.city}, ${data.country}`,
    LEVEL_WORDS[level] ? `${LEVEL_WORDS[level]}: ${title}` : title,
    !PRIVATE_PERSONS.includes(person) && message,
    HEALTH_NOTE,
  ];

  // Leave out the empty lines.
  return lines.filter(Boolean).join("\n");
}

// Copies the answer and tells the user if it worked.
function CopyButton({ data, person }) {
  const [status, setStatus] = useState("");

  async function handleCopy() {
    // Clear the old message, so screen readers also announce a second copy.
    setStatus("");

    try {
      await navigator.clipboard.writeText(getCopyText(data, person));
      setStatus(
        PRIVATE_PERSONS.includes(person)
          ? "Copied without the health message, to keep it private"
          : "Copied"
      );
    } catch {
      setStatus("Copying didn't work. Select the text and copy it yourself.");
    }
  }

  return (
    <div className={styles.copy}>
      <button type="button" onClick={handleCopy}>
        Copy answer
      </button>
      <p role="status">{status}</p>
    </div>
  );
}

// Used when the backend doesn't send any advice.
const NO_ADVICE = { title: "Advice is not available right now" };

// Shows the answer that the backend sends. It doesn't work out any advice.
export default function AdviceCard({ data, person, activity }) {
  const { level, title, message } = data.advice ?? NO_ADVICE;

  return (
    <section className={`card ${styles.advice} ${styles[level] || ""}`}>
      <p className={styles.details}>
        {data.city}, {data.country} · {toReadableText(person)} ·{" "}
        {toReadableText(activity)}
      </p>
      <h2 className={styles.title}>
        {LEVEL_WORDS[level] && (
          <span className={styles.level}>
            <LevelIcon level={level} />
            {LEVEL_WORDS[level]}:{" "}
          </span>
        )}
        {title}
      </h2>
      {message && <p className={styles.message}>{message}</p>}
      <p className={styles.note}>{HEALTH_NOTE}</p>
      {data.advice && <CopyButton data={data} person={person} />}
    </section>
  );
}
