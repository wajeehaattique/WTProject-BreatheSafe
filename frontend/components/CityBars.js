"use client";

import { useCities } from "@/lib/useCities";
import styles from "./CityBars.module.css";

// Bar colour for each category. The category is always written too.
const CATEGORY_COLORS = {
  Good: "#1a7a48",
  Moderate: "#b8890b",
  "Unhealthy for sensitive groups": "#d2691e",
  Unhealthy: "#bf2a2a",
  "Very unhealthy": "#7b3fa0",
  Hazardous: "#6d1a2d",
};

// Compares the AQI in six cities right now.
export default function CityBars() {
  const { data, failed } = useCities();

  if (failed) return <p>Live city data is not available right now.</p>;
  if (!data) return <p role="status">Loading the cities...</p>;

  // A bar fills the row at 300, or at the highest city if that is worse.
  const longest = Math.max(300, ...data.cities.map(({ aqi }) => aqi));

  return (
    <>
      {data.source === "sample" && <span className="badge">Sample data</span>}
      <ul className={styles.list} role="list">
        {data.cities.map(({ name, aqi, category }) => (
          <li key={name} className={styles.row}>
            <span className={styles.name}>{name}</span>
            <span className={styles.track}>
              <span
                className={styles.bar}
                style={{
                  width: `${(aqi / longest) * 100}%`,
                  background: CATEGORY_COLORS[category],
                }}
              />
            </span>
            <span className={styles.value}>
              <strong>{aqi}</strong> {category}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
