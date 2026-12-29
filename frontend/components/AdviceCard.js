import styles from "./AdviceCard.module.css";

// The word shown for each level, so the answer never depends on colour alone.
const LEVEL_WORDS = {
  safe: "Safe",
  careful: "Be careful",
  avoid: "Avoid",
};

// Shows the answer that the backend sends. It doesn't work out any advice.
export default function AdviceCard({ data }) {
  const { level, title, message } = data.advice;

  return (
    <section className={`card ${styles.advice} ${styles[level] || ""}`}>
      <h2 className={styles.title}>
        {LEVEL_WORDS[level] && (
          <span className={styles.level}>{LEVEL_WORDS[level]}: </span>
        )}
        {title}
      </h2>
      <p className={styles.message}>{message}</p>
    </section>
  );
}
