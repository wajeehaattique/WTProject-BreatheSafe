// Placeholder. Kainnat builds the real card.
export default function AdviceCard({ data, person, activity }) {
  return (
    <section className="card">
      <h2>{data.advice.title}</h2>
      <p>{data.advice.message}</p>
      <p className="muted">
        For: {person}, activity: {activity}
      </p>
    </section>
  );
}
