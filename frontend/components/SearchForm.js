"use client";

const PERSONS = [
  { value: "adult", label: "Adult" },
  { value: "child", label: "Child" },
  { value: "elderly", label: "Elderly person" },
  { value: "pregnant", label: "Pregnant woman" },
  { value: "asthma", label: "Person with asthma" },
  { value: "heart", label: "Person with heart disease" },
];

export default function SearchForm({ onSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSearch?.({ city: form.get("city").trim(), person: form.get("person") });
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label>
        City
        <input name="city" type="text" placeholder="e.g. Lahore" required />
      </label>
      <label>
        Who is it for?
        <select name="person">
          {PERSONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <button type="submit">Check the air</button>
    </form>
  );
}
