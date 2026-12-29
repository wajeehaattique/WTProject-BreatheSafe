"use client";

import { useState } from "react";
import AdviceCard from "@/components/AdviceCard";
import AirCards from "@/components/AirCards";
import ForecastChart from "@/components/ForecastChart";
import SearchForm from "@/components/SearchForm";
import { fetchAir } from "@/lib/api";

export default function Home() {
  // The answer, plus the person and activity it was made for.
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSearch({ city, person, activity }) {
    setLoading(true);
    setResult(null);

    try {
      const data = await fetchAir(city, person, activity);
      setResult({ data, person, activity });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Is the air safe for you today?</h1>
      <SearchForm onSearch={handleSearch} loading={loading} />

      <p role="status">{loading && "Checking the air..."}</p>

      {result && (
        <>
          <p className="muted">
            {result.data.city}, {result.data.country} (source:{" "}
            {result.data.source})
          </p>
          <AdviceCard
            data={result.data}
            person={result.person}
            activity={result.activity}
          />
          <AirCards current={result.data.current} />
          <ForecastChart
            forecast={result.data.forecast}
            bestTime={result.data.best_time}
          />
        </>
      )}
    </main>
  );
}
