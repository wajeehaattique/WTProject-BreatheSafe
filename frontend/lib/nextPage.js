// The pages that need an account. After signing in, we only send people to a
// page on this list, so a harmful link can't send them to another website.
const PRIVATE_PAGES = ["/check", "/account", "/admin"];

export function getNextPage() {
  const next = new URLSearchParams(window.location.search).get("next");
  return PRIVATE_PAGES.includes(next) ? next : "/check";
}
