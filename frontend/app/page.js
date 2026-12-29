"use client";

import { useEffect, useState } from "react";
import AdviceCard from "@/components/AdviceCard";
import AirCards from "@/components/AirCards";
import ForecastChart from "@/components/ForecastChart";
import SearchForm from "@/components/SearchForm";
import { fetchAir } from "@/lib/api";

// Fixed search for now. The search form will replace it.
const city = "Lahore";
const person = "adult";
const activity = "walk";

export default function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchAir(city, person, activity).then(setData).catch(console.error);
  }, []);

  return (
    <main>
      <h1>Is the air safe for you today?</h1>
      <SearchForm />

      {data && (
        <>
          <p className="muted">
            {data.city}, {data.country} (source: {data.source})
          </p>
          <AdviceCard data={data} person={person} activity={activity} />
          <AirCards current={data.current} />
          <ForecastChart forecast={data.forecast} bestTime={data.best_time} />
        </>
      )}
    </main>
  );
}
