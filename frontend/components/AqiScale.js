import styles from "./AqiScale.module.css";

// The six parts of the US AQI scale, from docs/RULES.md.
// "end" is the highest AQI in the part. Hazardous has no real end, so the bar
// stops at 500.
const PARTS = [
  { name: "Good", range: "0–50", end: 50, color: styles.good },
  { name: "Moderate", range: "51–100", end: 100, color: styles.moderate },
  {
    name: "Unhealthy for sensitive groups",
    range: "101–150",
    end: 150,
    color: styles.sensitive,
  },
  { name: "Unhealthy", range: "151–200", end: 200, color: styles.unhealthy },
  {
    name: "Very unhealthy",
    range: "201–300",
    end: 300,
    color: styles.veryUnhealthy,
  },
  { name: "Hazardous", range: "301+", end: 500, color: styles.hazardous },
];

// Finds how far along the bar an AQI is, from 0 to 100 percent.
// It only places the marker. The backend decides the category.
function getPosition(aqi) {
  const lastEnd = PARTS[PARTS.length - 1].end;
  const value = Math.min(Math.max(aqi, 0), lastEnd);

  const index = PARTS.findIndex((part) => value <= part.end);
  const start = index === 0 ? 0 : PARTS[index - 1].end;
  const distanceInPart = (value - start) / (PARTS[index].end - start);

  return ((index + distanceInPart) / PARTS.length) * 100;
}

// A coloured bar with one equal part for each AQI category,
// a marker for the current AQI, and a text label for each part.
export default function AqiScale({ aqi }) {
  const isMissing = aqi === null || aqi === undefined;

  return (
    <div className="card">
      <div
        className={styles.scale}
        role="img"
        aria-label={isMissing ? "AQI scale" : `AQI scale, current AQI: ${aqi}`}
      >
        <div className={styles.bar}>
          {PARTS.map((part) => (
            <span
              key={part.name}
              className={`${styles.part} ${part.color}`}
            />
          ))}
        </div>
        {!isMissing && (
          <span
            className={styles.marker}
            style={{ "--position": `${getPosition(aqi)}%` }}
          />
        )}
      </div>
      {/* Safari ignores lists without bullets, unless the role is written. */}
      <ul className={styles.labels} role="list">
        {PARTS.map((part) => (
          <li key={part.name} className={styles.label}>
            <span className={`${styles.dot} ${part.color}`} />
            <span>
              <strong>{part.range}</strong> {part.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
