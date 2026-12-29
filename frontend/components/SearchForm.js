"use client";

export default function SearchForm({ onSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSearch?.({ city: form.get("city").trim() });
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label>
        City
        <input name="city" type="text" placeholder="e.g. Lahore" required />
      </label>
      <button type="submit">Check the air</button>
    </form>
  );
}
