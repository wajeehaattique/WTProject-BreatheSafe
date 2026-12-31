import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="text-page">
      <h1>We can&apos;t find that page</h1>
      <p>The address may be wrong, or the page may have moved.</p>
      <p>
        <Link href="/" className="button">
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
