import styles from "./AdviceCard.module.css";

// The word shown for each level, so the answer never depends on colour alone.
const LEVEL_WORDS = {
  safe: "Safe",
  careful: "Be careful",
  avoid: "Avoid",
};

// Turns a value like "outdoor_work" into "Outdoor work".
function toReadableText(value) {
  const text = value.replaceAll("_", " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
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
          <span className={styles.level}>{LEVEL_WORDS[level]}: </span>
        )}
        {title}
      </h2>
      {message && <p className={styles.message}>{message}</p>}
      <p className={styles.note}>
        General information only. Ask a doctor about your own health.
      </p>
    </section>
  );
}
