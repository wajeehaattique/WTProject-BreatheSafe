"use client";

import { useEffect, useState } from "react";

// Two parts of the home page show the cities. Keeping the request here means
// they share one answer.
let request = null;

async function fetchCities() {
  const response = await fetch("/api/cities", {
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("No city data");
  return response.json();
}

// Returns { data, failed }. "data" is null while loading.
export function useCities() {
  const [state, setState] = useState({ data: null, failed: false });

  useEffect(() => {
    let isOpen = true;
    request ??= fetchCities();
    request
      .then((data) => isOpen && setState({ data, failed: false }))
      .catch(() => {
        request = null; // Ask again next time.
        if (isOpen) setState({ data: null, failed: true });
      });
    return () => {
      isOpen = false;
    };
  }, []);

  return state;
}
