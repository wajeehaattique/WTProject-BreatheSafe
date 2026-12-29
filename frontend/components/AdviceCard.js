import styles from "./AdviceCard.module.css";

// Shows the answer that the backend sends. It doesn't work out any advice.
export default function AdviceCard({ data }) {
  const { title, message } = data.advice;

  return (
    <section className={`card ${styles.advice}`}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.message}>{message}</p>
    </section>
  );
}
