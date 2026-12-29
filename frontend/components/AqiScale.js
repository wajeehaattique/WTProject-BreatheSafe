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

// Screen readers can't see the colours, so they get the scale as text.
const DESCRIPTION = PARTS.map((part) => `${part.range} ${part.name}`).join(", ");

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
// and a marker for the current AQI.
export default function AqiScale({ aqi }) {
  const isMissing = aqi === null || aqi === undefined;
  const label = `AQI scale: ${DESCRIPTION}.`;

  return (
    <div className="card">
      <div
        className={styles.scale}
        role="img"
        aria-label={isMissing ? label : `${label} Current AQI: ${aqi}.`}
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
    </div>
  );
}
