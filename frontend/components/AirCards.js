import AqiScale from "./AqiScale";
import styles from "./AirCards.module.css";

// Micrograms per cubic metre, the unit for PM2.5 and PM10.
const UNIT = "µg/m³";

// One small card with a label, a large value and a short note under it.
function AirCard({ label, value, note }) {
  // Only null and undefined count as missing, so 0 still shows as 0.
  const isMissing = value === null || value === undefined;

  return (
    <div className={`card ${styles.airCard}`}>
      <h3 className={styles.label}>{label}</h3>
      <p className={styles.value}>{isMissing ? "No data" : value}</p>
      {!isMissing && <p className={styles.note}>{note}</p>}
    </div>
  );
}

// A question that people can open to read a short answer.
// The browser handles opening, closing and the keyboard.
function Explain({ question, children }) {
  return (
    <details className={styles.explain}>
      <summary>{question}</summary>
      <p>{children}</p>
    </details>
  );
}

// Rounds a value to one decimal, only for display.
// "?." skips a missing value, so the card still shows "No data".
function toOneDecimal(value) {
  return value?.toFixed(1);
}

// Shows the air quality values that the backend sends.
export default function AirCards({ current }) {
  const { aqi, category, pm2_5, pm10 } = current ?? {};

  return (
    <section>
      <h2>Air quality now</h2>
      <div className={styles.grid}>
        <AirCard label="AQI" value={aqi} note={category} />
        <AirCard label="PM2.5" value={toOneDecimal(pm2_5)} note={UNIT} />
        <AirCard label="PM10" value={toOneDecimal(pm10)} note={UNIT} />
      </div>
      <AqiScale aqi={aqi} />
      <Explain question="What is AQI?">
        AQI means Air Quality Index, a number that shows how clean or polluted
        the air is. A higher number means more pollution and a higher health
        risk.
      </Explain>
      <Explain question="What is PM2.5?">
        PM2.5 means very small particles in the air, 2.5 micrometres wide or
        less. They are too small to see and can go deep into the lungs.
      </Explain>
      <Explain question="What is PM10?">
        PM10 means particles in the air that are 10 micrometres wide or less,
        such as dust. They are small enough to breathe in.
      </Explain>
    </section>
  );
}
