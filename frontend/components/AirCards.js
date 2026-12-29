import styles from "./AirCards.module.css";

// One small card with a label and a large value.
function AirCard({ label, value }) {
  return (
    <div className={`card ${styles.airCard}`}>
      <h3 className={styles.label}>{label}</h3>
      <p className={styles.value}>{value}</p>
    </div>
  );
}

// Shows the air quality values that the backend sends.
export default function AirCards({ current }) {
  return (
    <section>
      <h2>Air quality now</h2>
      <div className={styles.grid}>
        <AirCard label="AQI" value={current.aqi} />
      </div>
      <p className="muted">
        {current.category}, PM2.5: {current.pm2_5}, PM10: {current.pm10}
      </p>
    </section>
  );
}
