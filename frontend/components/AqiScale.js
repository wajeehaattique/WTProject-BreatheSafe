import styles from "./AqiScale.module.css";

// The six parts of the US AQI scale, from docs/RULES.md.
const PARTS = [
  { name: "Good", range: "0–50", color: styles.good },
  { name: "Moderate", range: "51–100", color: styles.moderate },
  {
    name: "Unhealthy for sensitive groups",
    range: "101–150",
    color: styles.sensitive,
  },
  { name: "Unhealthy", range: "151–200", color: styles.unhealthy },
  { name: "Very unhealthy", range: "201–300", color: styles.veryUnhealthy },
  { name: "Hazardous", range: "301+", color: styles.hazardous },
];

// Screen readers can't see the colours, so they get the scale as text.
const DESCRIPTION = PARTS.map((part) => `${part.range} ${part.name}`).join(", ");

// A coloured bar with one equal part for each AQI category.
export default function AqiScale() {
  return (
    <div className="card">
      <div
        className={styles.bar}
        role="img"
        aria-label={`AQI scale: ${DESCRIPTION}`}
      >
        {PARTS.map((part) => (
          <span key={part.name} className={`${styles.part} ${part.color}`} />
        ))}
      </div>
    </div>
  );
}
