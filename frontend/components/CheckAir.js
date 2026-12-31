"use client";

import { useEffect, useRef, useState } from "react";
import AdviceCard from "@/components/AdviceCard";
import AirCards from "@/components/AirCards";
import ForecastChart from "@/components/ForecastChart";
import GuidelineBars from "@/components/GuidelineBars";
import LoadingCards from "@/components/LoadingCards";
import SearchForm from "@/components/SearchForm";
import { fetchAir } from "@/lib/api";
import { saveLastCity } from "@/lib/lastCity";

// The main tool: search, answer, air quality cards and forecast.
export default function CheckAir() {
  // The answer, plus the person and activity it was made for.
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // Kept so "Try again" can repeat the same search.
  const [lastSearch, setLastSearch] = useState(null);

  // Points to the result or the error, whichever is on the page.
  const outcome = useRef(null);

  // Take the user to the outcome when a search finishes.
  useEffect(() => {
    if (result || error) {
      outcome.current.focus({ preventScroll: true });
      outcome.current.scrollIntoView();
    }
  }, [result, error]);

  async function handleSearch(search) {
    const { city, person, activity } = search;

    setLastSearch(search);
    setLoading(true);
    setResult(null);
    setError("");

    try {
      const data = await fetchAir(city, person, activity);
      setResult({ data, person, activity });
      saveLastCity(city);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Is the air safe for you today?</h1>
      <p className="muted">
        Enter your city, choose who it is for and an activity, then select
        &quot;Check the air&quot;.
      </p>
      <SearchForm onSearch={handleSearch} loading={loading} />

      <p role="status">{loading && "Checking the air..."}</p>
      {loading && <LoadingCards />}

      {error && (
        <div className="error" ref={outcome} tabIndex={-1}>
          <p role="alert">{error}</p>
          <button type="button" onClick={() => handleSearch(lastSearch)}>
            Try again
          </button>
        </div>
      )}

      {result && (
        <section
          className="result"
          ref={outcome}
          tabIndex={-1}
          aria-label="Result"
        >
          {result.data.source === "sample" && (
            <span className="badge">Sample data</span>
          )}
          <AdviceCard
            data={result.data}
            person={result.person}
            activity={result.activity}
          />
          <AirCards current={result.data.current} />
          <GuidelineBars current={result.data.current} />
          <ForecastChart
            forecast={result.data.forecast}
            bestTime={result.data.best_time}
          />
        </section>
      )}
    </main>
  );
}
