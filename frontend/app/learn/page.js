import Link from "next/link";
import AqiScale from "@/components/AqiScale";
import styles from "./learn.module.css";

export const metadata = { title: "Air quality guide" };

// Short versions of the US EPA Air Quality Guide for Particle Pollution.
const LEVELS = [
  { range: "0–50", name: "Good", sensitive: "Enjoy the outdoors.", others: "Enjoy the outdoors." },
  { range: "51–100", name: "Moderate", sensitive: "Usually fine. Slow down if you cough or feel short of breath.", others: "Enjoy the outdoors." },
  { range: "101–150", name: "Unhealthy for sensitive groups", sensitive: "Go out for less time and take more breaks.", others: "Usually fine." },
  { range: "151–200", name: "Unhealthy", sensitive: "Avoid long or hard activity outside.", others: "Do less hard activity and take more breaks." },
  { range: "201–300", name: "Very unhealthy", sensitive: "Avoid all activity outside.", others: "Avoid long or hard activity outside." },
  { range: "301+", name: "Hazardous", sensitive: "Stay indoors and rest.", others: "Avoid all activity outside." },
];

export default function LearnPage() {
  return (
    <main className={styles.page}>
      <h1>Air quality guide</h1>
      <p className={styles.lead}>
        AQI means Air Quality Index. It turns the pollution in the air into one
        number. The higher the number, the bigger the health risk.
      </p>
      <AqiScale />

      <h2>What to do at each level</h2>
      <div className={styles.scroll} tabIndex={0} role="region" aria-label="What to do at each level">
        <table>
          <thead>
            <tr>
              <th scope="col">AQI</th>
              <th scope="col">Sensitive people</th>
              <th scope="col">Everyone else</th>
            </tr>
          </thead>
          <tbody>
            {LEVELS.map(({ range, name, sensitive, others }) => (
              <tr key={range}>
                <th scope="row">
                  {range}
                  <span>{name}</span>
                </th>
                <td>{sensitive}</td>
                <td>{others}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Who is sensitive?</h2>
      <p>
        Children and teenagers, older adults, pregnant women, people with asthma
        or another lung disease, people with heart disease, and people who work
        outdoors.
      </p>

      <h2>What are PM2.5 and PM10?</h2>
      <p>
        They are tiny particles in the air. PM10 is 10 micrometres wide or less,
        such as dust. PM2.5 is even smaller, 2.5 micrometres or less, and can go
        deep into the lungs. Smoke and vehicles make a lot of it.
      </p>

      <h2>Simple ways to breathe less pollution</h2>
      <ul>
        <li>Go out in the cleanest hours of the day.</li>
        <li>Choose an easier activity, or make it shorter.</li>
        <li>Exercise away from busy roads.</li>
        <li>Don&apos;t burn leaves or rubbish.</li>
      </ul>

      <p>
        <Link href="/check" className="button">
          Check the air now
        </Link>
      </p>

      <p className="muted">
        Source: US EPA,{" "}
        <a href="https://document.airnow.gov/air-quality-guide-for-particle-pollution.pdf">
          Air Quality Guide for Particle Pollution
        </a>
        . General information only. Ask a doctor about your own health.
      </p>
    </main>
  );
}
