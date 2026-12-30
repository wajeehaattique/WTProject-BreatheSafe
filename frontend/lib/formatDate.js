// Writes a date from the database as "30 Dec 2026".
export function formatDate(value) {
  if (!value) return "Never";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
