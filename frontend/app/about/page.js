import Link from "next/link";

export const metadata = { title: "About us" };

export default function AboutPage() {
  return (
    <main className="text-page">
      <h1>About BreatheSafe</h1>
      <p>
        Many apps show an air quality number. Most people don&apos;t know what
        to do with it. BreatheSafe turns that number into an answer for you:
        Safe, Be careful or Avoid.
      </p>

      <h2>Who made it</h2>
      <p>
        We are three students, and this is our Web Technologies project.
      </p>
      <ul>
        <li>
          <strong>Wajeeha</strong> made the base website and the search.
        </li>
        <li>
          <strong>Kainat</strong> made the answer, the air quality cards and the
          AQI scale.
        </li>
        <li>
          <strong>Hussain</strong> made the backend, the forecast, the home page
          and the accounts.
        </li>
      </ul>

      <h2>How it is built</h2>
      <p>
        The website uses Next.js and Chart.js. The backend uses Python and Flask.
        Accounts use Supabase. The air quality numbers come from{" "}
        <a href="https://open-meteo.com/">Open-Meteo</a>.
      </p>

      <h2>What it can&apos;t do</h2>
      <p>
        The numbers come from a model, not from a sensor on your street. The
        advice is general and can&apos;t replace a doctor.
      </p>

      <p>
        <Link href="/check" className="button">
          Check the air
        </Link>
      </p>
    </main>
  );
}
