const TIME_LIMIT = 15000; // 15 seconds

const DEFAULT_ERROR = "Something went wrong. Please try again.";
const TIMEOUT_ERROR = "This is taking too long. Please try again.";
const CONNECTION_ERROR =
  "We couldn't connect. Check your internet and try again.";

// Asks our own API for the air quality answer.
// Throws an Error with a message that can be shown to the user.
export async function fetchAir(city, person, activity) {
  const params = new URLSearchParams({ city, person, activity });

  // Stops the request by itself when the time limit is reached.
  const signal = AbortSignal.timeout(TIME_LIMIT);

  let response;
  try {
    response = await fetch(`/api/air?${params}`, { signal });
  } catch {
    throw new Error(signal.aborted ? TIMEOUT_ERROR : CONNECTION_ERROR);
  }

  const body = await response.json().catch(() => null);

  // The time can also run out while the answer is still arriving.
  if (!body && signal.aborted) {
    throw new Error(TIMEOUT_ERROR);
  }

  if (!response.ok || !body) {
    throw new Error(body?.error?.message || DEFAULT_ERROR);
  }

  return body;
}
