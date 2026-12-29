// Placeholder. Kainnat builds the real cards.
export default function AirCards({ current }) {
  return (
    <section className="card">
      <h2>Air quality now</h2>
      <p>
        AQI {current.aqi} ({current.category})
      </p>
      <p className="muted">
        PM2.5: {current.pm2_5}, PM10: {current.pm10}
      </p>
    </section>
  );
}
