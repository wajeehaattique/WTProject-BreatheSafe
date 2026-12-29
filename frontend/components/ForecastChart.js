"use client";

import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import styles from "./ForecastChart.module.css";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

// Chart.js draws on a canvas, which can't read our CSS variables.
// These match --accent, --muted and --border in globals.css.
const BEST_COLOR = "#a78bfa";
const BAR_COLOR = "#6b6484";
const TEXT_COLOR = "#b3adc8";
const GRID_COLOR = "#342f49";

// Turns "2026-12-29T14:00" into "2 PM". The time is already the city's local
// time, so we don't use Date, which could change it to the visitor's timezone.
function formatHour(time) {
  const hour = Number(time.slice(11, 13));
  return `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`;
}

// Adds "tomorrow" when the time is not on the same day as the first hour.
function formatHourAndDay(time, firstTime) {
  const isSameDay = time.slice(0, 10) === firstTime.slice(0, 10);
  return isSameDay ? formatHour(time) : `${formatHour(time)} tomorrow`;
}

// Writes "1 PM to 3 PM tomorrow", or "11 PM to 1 AM tomorrow".
function formatRange(start, end, firstTime) {
  const isSameDay = start.slice(0, 10) === end.slice(0, 10);
  const from = isSameDay ? formatHour(start) : formatHourAndDay(start, firstTime);
  return `${from} to ${formatHourAndDay(end, firstTime)}`;
}

// Shows the next 24 hours and the cleanest time, both sent by the backend.
export default function ForecastChart({ forecast, bestTime }) {
  if (!forecast?.length) {
    return (
      <section className="card">
        <h2>Next 24 hours</h2>
        <p>The forecast is not available right now.</p>
      </section>
    );
  }

  const firstTime = forecast[0].time;

  // Both times look like "2026-12-29T14:00", so comparing the text works.
  const isBestHour = ({ time }) =>
    Boolean(bestTime) && time >= bestTime.start && time < bestTime.end;

  const chartData = {
    labels: forecast.map(({ time }) => formatHour(time)),
    datasets: [
      {
        label: "AQI",
        data: forecast.map(({ aqi }) => aqi),
        backgroundColor: forecast.map((hour) =>
          isBestHour(hour) ? BEST_COLOR : BAR_COLOR
        ),
        borderRadius: 4,
        maxBarThickness: 24,
      },
    ],
  };

  const options = {
    animation: false,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      tooltip: {
        displayColors: false,
        callbacks: {
          title: ([item]) =>
            formatHourAndDay(forecast[item.dataIndex].time, firstTime),
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: TEXT_COLOR, maxRotation: 0, autoSkipPadding: 12 },
      },
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: { color: GRID_COLOR },
        ticks: { color: TEXT_COLOR, maxTicksLimit: 6 },
        title: { display: true, text: "AQI", color: TEXT_COLOR },
      },
    },
  };

  return (
    <section className="card">
      <h2>Next 24 hours</h2>

      {bestTime ? (
        <>
          <p className={styles.best}>
            {bestTime.level === "avoid"
              ? "Cleanest time, but still not safe: "
              : "Cleanest time: "}
            <strong>
              {formatRange(bestTime.start, bestTime.end, firstTime)}
            </strong>{" "}
            (AQI {bestTime.aqi})
          </p>
          <p className="muted">
            Lower bars mean cleaner air. The purple bars are the cleanest time.
          </p>
        </>
      ) : (
        <p>We couldn&apos;t find a cleanest time in this forecast.</p>
      )}

      <div className={styles.chart}>
        <Bar
          data={chartData}
          options={options}
          role="img"
          aria-label="Bar chart of the AQI for each of the next 24 hours. The same values are in the table below."
        />
      </div>

      <details className={styles.details}>
        <summary>Show as a table</summary>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Time</th>
              <th scope="col">AQI</th>
            </tr>
          </thead>
          <tbody>
            {forecast.map((hour) => (
              <tr key={hour.time}>
                <td>
                  {formatHourAndDay(hour.time, firstTime)}
                  {isBestHour(hour) && " (cleanest)"}
                </td>
                <td>{hour.aqi ?? "No data"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
