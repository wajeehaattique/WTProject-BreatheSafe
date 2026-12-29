"use client";

import { useEffect, useRef } from "react";
import { loadLastCity } from "@/lib/lastCity";

const POPULAR_CITIES = ["Lahore", "Karachi", "Islamabad", "Peshawar", "Quetta"];

const PERSONS = [
  { value: "adult", label: "Adult" },
  { value: "child", label: "Child" },
  { value: "elderly", label: "Elderly person" },
  { value: "pregnant", label: "Pregnant woman" },
  { value: "asthma", label: "Person with asthma" },
  { value: "heart", label: "Person with heart disease" },
];

const ACTIVITIES = [
  { value: "walk", label: "Walk" },
  { value: "exercise", label: "Exercise" },
  { value: "school", label: "Go to school" },
  { value: "outdoor_work", label: "Work outdoors" },
  { value: "sports", label: "Play sports" },
];

function Dropdown({ label, name, options }) {
  return (
    <label>
      {label}
      <select name={name}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function SearchForm({ onSearch, loading }) {
  const cityInput = useRef(null);

  // Fill in the last city when the page opens, unless the user already typed.
  useEffect(() => {
    if (!cityInput.current.value) {
      cityInput.current.value = loadLastCity();
    }
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSearch({
      city: form.get("city").trim(),
      person: form.get("person"),
      activity: form.get("activity"),
    });
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="popular-cities" role="group" aria-label="Popular cities">
        <span className="muted">Popular cities:</span>
        {/* type="button" fills the box without sending the form. */}
        {POPULAR_CITIES.map((city) => (
          <button
            key={city}
            type="button"
            className="city-button"
            onClick={() => (cityInput.current.value = city)}
          >
            {city}
          </button>
        ))}
      </div>
      <label>
        City
        <input
          ref={cityInput}
          name="city"
          type="text"
          placeholder="e.g. Lahore"
          required
        />
      </label>
      <Dropdown label="Who is it for?" name="person" options={PERSONS} />
      <Dropdown label="Activity" name="activity" options={ACTIVITIES} />
      <button type="submit" disabled={loading}>Check the air</button>
    </form>
  );
}
