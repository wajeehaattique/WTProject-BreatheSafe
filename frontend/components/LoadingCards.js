// Grey cards shown while the answer is loading.
// aria-hidden: screen readers get the "Checking the air..." message instead.
export default function LoadingCards() {
  return (
    <div className="loading-cards" aria-hidden="true">
      <div className="card loading-large" />
      <div className="card" />
      <div className="card" />
      <div className="card" />
    </div>
  );
}
