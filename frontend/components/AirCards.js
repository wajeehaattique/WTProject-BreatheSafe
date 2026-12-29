import styles from "./AirCards.module.css";

// Micrograms per cubic metre, the unit for PM2.5 and PM10.
const UNIT = "µg/m³";

// One small card with a label, a large value and a short note under it.
function AirCard({ label, value, note }) {
  return (
    <div className={`card ${styles.airCard}`}>
      <h3 className={styles.label}>{label}</h3>
      <p className={styles.value}>{value}</p>
      <p className={styles.note}>{note}</p>
    </div>
  );
}

// Shows the air quality values that the backend sends.
export default function AirCards({ current }) {
  return (
    <section>
      <h2>Air quality now</h2>
      <div className={styles.grid}>
        <AirCard label="AQI" value={current.aqi} note={current.category} />
        <AirCard label="PM2.5" value={current.pm2_5} note={UNIT} />
        <AirCard label="PM10" value={current.pm10} note={UNIT} />
      </div>
    </section>
  );
}
