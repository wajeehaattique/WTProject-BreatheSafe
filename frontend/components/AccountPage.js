"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { formatDate } from "@/lib/formatDate";
import { useAuth } from "./AuthProvider";
import styles from "./AuthForms.module.css";

export default function AccountPage() {
  const { user, profile, setProfile } = useAuth();
  const [status, setStatus] = useState("");

  if (!supabase || !profile) {
    return (
      <main className="text-page">
        <h1>My account</h1>
        <p role="status">
          {supabase ? "Loading your account..." : "No account in this preview."}
        </p>
      </main>
    );
  }

  if (profile.failed) {
    return (
      <main className="text-page">
        <h1>My account</h1>
        <p role="alert">We couldn&apos;t load your account. Please try again later.</p>
      </main>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("name").trim();
    setStatus("Saving...");

    const { error } = await supabase
      .from("profiles")
      .update({ full_name: name })
      .eq("id", user.id);

    if (!error) setProfile({ ...profile, full_name: name });
    setStatus(error ? "We couldn't save your name. Please try again." : "Saved");
  }

  return (
    <main className="text-page">
      <h1>My account</h1>
      <div className="card">
        <p>
          <strong>Email:</strong> {profile.email}
        </p>
        <p>
          <strong>Joined:</strong> {formatDate(profile.created_at)}
        </p>
        <form onSubmit={handleSubmit}>
          <label className={styles.field}>
            Name
            <input
              name="name"
              defaultValue={profile.full_name}
              autoComplete="name"
              maxLength={80}
              required
            />
          </label>
          <p>
            <button type="submit" className="button">
              Save name
            </button>{" "}
            <span role="status">{status}</span>
          </p>
        </form>
      </div>
      <p>
        <Link href="/reset-password">Change your password</Link>
      </p>
    </main>
  );
}
