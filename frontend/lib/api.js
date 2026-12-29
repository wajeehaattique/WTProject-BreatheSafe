const DEFAULT_ERROR = "Something went wrong. Please try again.";

// Asks our own API for the air quality answer.
// Throws an Error with a message that can be shown to the user.
export async function fetchAir(city, person, activity) {
  const params = new URLSearchParams({ city, person, activity });

  let response;
  try {
    response = await fetch(`/api/air?${params}`);
  } catch {
    throw new Error("We couldn't connect. Check your internet and try again.");
  }

  const body = await response.json().catch(() => null);

  if (!response.ok || !body) {
    throw new Error(body?.error?.message || DEFAULT_ERROR);
  }

  return body;
}
