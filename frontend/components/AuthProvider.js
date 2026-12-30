"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const AuthContext = createContext(null);

// Gives every page the signed-in user and their profile.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  // True until we know if somebody is signed in.
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    if (!supabase) return;

    // Runs once at the start, and again after every sign-in or sign-out.
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = user?.id;

  useEffect(() => {
    if (!userId) {
      setProfile(null);
      return;
    }

    let isCurrent = true;
    supabase
      .from("profiles")
      .select("full_name, email, role, created_at")
      .eq("id", userId)
      .single()
      .then(({ data, error }) => {
        // "failed" lets pages show a message instead of loading for ever.
        if (isCurrent) setProfile(error ? { failed: true } : data);
      });
    return () => {
      isCurrent = false;
    };
  }, [userId]);

  return (
    <AuthContext.Provider value={{ user, profile, setProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
