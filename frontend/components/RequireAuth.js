"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "./AuthProvider";

// Shown while the website has no Supabase database.
export function NotConnected({ children }) {
  return (
    <main className="text-page">
      <h1>Accounts are not connected yet</h1>
      <p>
        Sign-up and sign-in start working when the Supabase database is
        connected. The steps are in the project README.
      </p>
      {children}
    </main>
  );
}

// Shows a page only to people who are signed in. Others go to sign-in first.
export default function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    if (supabase && !loading && !user) {
      router.replace(`/signin?next=${pathname}`);
    }
  }, [loading, user, router, pathname]);

  if (!supabase) {
    if (preview) return children;
    return (
      <NotConnected>
        {/* Only on our own computers. The published website never shows it. */}
        {process.env.NODE_ENV === "development" && (
          <button
            type="button"
            className="button"
            onClick={() => setPreview(true)}
          >
            Preview this page
          </button>
        )}
      </NotConnected>
    );
  }

  if (!user) {
    return (
      <main>
        <p role="status">Checking your account...</p>
      </main>
    );
  }

  return children;
}
