const KEY = "breathesafe-last-city";

// Only the city is saved. The person can show a health condition,
// so it must never be stored.
// Some browsers block localStorage. Then we simply don't remember the city.
export function saveLastCity(city) {
  try {
    localStorage.setItem(KEY, city);
  } catch {}
}

export function loadLastCity() {
  try {
    return localStorage.getItem(KEY) || "";
  } catch {
    return "";
  }
}
