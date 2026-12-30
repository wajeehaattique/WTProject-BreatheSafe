import styles from "./GuidelineBars.module.css";

// World Health Organization guidelines from 2021 for a 24-hour average.
// https://www.who.int/publications/i/item/9789240034228
const GUIDELINES = [
  { key: "pm2_5", name: "PM2.5", limit: 15 },
  { key: "pm10", name: "PM10", limit: 45 },
];

function getSentence(value, limit) {
  const times = value / limit;
  if (times <= 1) return "Within the daily guideline";
  return `${times.toFixed(1)} times the daily guideline`;
}

// Shows how far PM2.5 and PM10 are above the WHO daily guideline.
export default function GuidelineBars({ current }) {
  const rows = GUIDELINES.filter(({ key }) => typeof current?.[key] === "number");
  if (rows.length === 0) return null;

  return (
    <section className="card">
      <h2>Compared with the WHO guideline</h2>
      <ul className={styles.list} role="list">
        {rows.map(({ key, name, limit }) => {
          const value = current[key];
          // Leave some space after the longer of the two.
          const longest = Math.max(value, limit) * 1.1;

          return (
            <li key={key}>
              <p className={styles.heading}>
                <strong>{name}</strong> {getSentence(value, limit)}
              </p>
              <div className={styles.track}>
                <span
                  className={value > limit ? styles.over : styles.within}
                  style={{ width: `${(value / longest) * 100}%` }}
                />
                <span
                  className={styles.limit}
                  style={{ left: `${(limit / longest) * 100}%` }}
                />
              </div>
              <p className="muted">
                Now {value.toFixed(1)} µg/m³. The line marks the guideline,{" "}
                {limit} µg/m³.
              </p>
            </li>
          );
        })}
      </ul>
      <p className="muted">
        The guideline is for a 24-hour average, so one hour above it is a sign
        to be careful, not a full comparison.
      </p>
    </section>
  );
}
