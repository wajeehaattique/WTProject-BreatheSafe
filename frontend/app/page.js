import Link from "next/link";
import AqiScale from "@/components/AqiScale";
import CityBars from "@/components/CityBars";
import SkylineWindow from "@/components/SkylineWindow";
import styles from "./home.module.css";

// The same answers that backend/advice.py gives for an AQI of 170.
const SAME_AIR = [
  { who: "Adult", what: "Walk", level: "Be careful", tip: "Keep it short and easy." },
  { who: "Child", what: "Go to school", level: "Be careful", tip: "Keep the trip short." },
  { who: "Person with asthma", what: "Exercise", level: "Avoid", tip: "Exercise indoors." },
];

const QUESTIONS = [
  {
    question: "Where do the numbers come from?",
    answer:
      "From Open-Meteo, a free weather and air quality service. Its numbers come from a computer model of the air, not from a sensor on your street, so your own street can be cleaner or dirtier.",
  },
  {
    question: "Who writes the advice?",
    answer:
      "It follows two guides from the US Environmental Protection Agency. We put their advice into three simple answers: Safe, Be careful and Avoid.",
  },
  {
    question: "Why do I need an account?",
    answer:
      "So we know how many people use BreatheSafe. We save your name, email and sign-in times. We don't save who you check the air for.",
  },
  {
    question: "Can this replace my doctor?",
    answer:
      "No. It is general information. If you feel unwell, or have a health condition, talk to a doctor.",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className={styles.hero}>
        <div>
          <h1>Look at the air before you go out.</h1>
          <p className={styles.lead}>
            Choose your city, who is going and what you plan to do. BreatheSafe
            tells you if it&apos;s safe, and the cleanest time to go.
          </p>
          <p className={styles.actions}>
            <Link href="/check" className="button">
              Check the air
            </Link>
            <Link href="/learn" className="button button-plain">
              What is AQI?
            </Link>
          </p>
        </div>
        <SkylineWindow />
      </section>

      <section className={styles.section}>
        <h2>Six cities, right now</h2>
        <p className="muted">
          A longer bar means more polluted air. The worst city is first.
        </p>
        <CityBars />
      </section>

      <section className={styles.section}>
        <h2>The same air is not the same for everyone</h2>
        <p>
          At an AQI of 170, one person can go for a short walk while another
          should stay in. That is why we ask who is going.
        </p>
        <ul className={styles.people} role="list">
          {SAME_AIR.map(({ who, what, level, tip }) => (
            <li key={who} data-level={level}>
              <p className={styles.who}>{who}</p>
              <p className="muted">{what}</p>
              <p className={styles.level}>{level}</p>
              <p>{tip}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>How it works</h2>
        <ol className={styles.steps}>
          <li>
            <h3>Tell us your plan</h3>
            <p>Your city, who is going, and the activity.</p>
          </li>
          <li>
            <h3>We read the live air</h3>
            <p>The AQI, PM2.5 and PM10, and the next 24 hours.</p>
          </li>
          <li>
            <h3>You get one clear answer</h3>
            <p>Safe, Be careful or Avoid, with the cleanest two hours.</p>
          </li>
        </ol>
      </section>

      <section className={styles.section}>
        <h2>Read the AQI in seconds</h2>
        <p className="muted">
          The Air Quality Index starts at 0. Lower is cleaner.
        </p>
        <AqiScale />
        <p>
          <Link href="/learn">See what to do at each level</Link>
        </p>
      </section>

      <section className={styles.section}>
        <h2>Questions people ask</h2>
        {QUESTIONS.map(({ question, answer }) => (
          <details key={question} className={styles.question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>

      <section className={styles.last}>
        <h2>Going out today?</h2>
        <p>Make a free account and check first.</p>
        <Link href="/signup" className={`button ${styles.sun}`}>
          Create your account
        </Link>
      </section>
    </main>
  );
}
