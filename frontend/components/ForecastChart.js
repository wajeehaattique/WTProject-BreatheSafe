// Placeholder. Hussain builds the real chart.
export default function ForecastChart({ forecast, bestTime }) {
  return (
    <section className="card">
      <h2>Next 24 hours</h2>
      <p>
        {bestTime.level === "avoid"
          ? "Cleanest time, but still not safe"
          : "Cleanest time"}
        : {bestTime.start.slice(11)} to {bestTime.end.slice(11)} (AQI{" "}
        {bestTime.aqi})
      </p>
      <p className="muted">{forecast.length} hourly values ready for the chart</p>
    </section>
  );
}
