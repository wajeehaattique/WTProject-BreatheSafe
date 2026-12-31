"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "./AuthProvider";
import styles from "./SiteHeader.module.css";

const LINKS = [
  { href: "/check", label: "Check the air" },
  { href: "/learn", label: "Air quality guide" },
  { href: "/about", label: "About us" },
];

export default function SiteHeader() {
  const { user, profile } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const close = () => setIsOpen(false);

  async function handleSignOut() {
    close();
    // "local" signs out this device only, and works without internet.
    await supabase.auth.signOut({ scope: "local" });
    router.push("/");
  }

  const links = [...LINKS];
  if (user) links.push({ href: "/account", label: "My account" });
  if (profile?.role === "admin") links.push({ href: "/admin", label: "Admin" });

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} onClick={close}>
          {/* Empty alt: the name is already written next to the icon. */}
          <img src="/icon.svg" alt="" width="32" height="32" />
          BreatheSafe
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls="site-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="site-menu"
          aria-label="Main"
          className={`${styles.nav} ${isOpen ? styles.open : ""}`}
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={close}
            >
              {label}
            </Link>
          ))}
          {user ? (
            <button
              type="button"
              className="button button-plain"
              onClick={handleSignOut}
            >
              Sign out
            </button>
          ) : (
            <>
              <Link
                href="/signin"
                aria-current={pathname === "/signin" ? "page" : undefined}
                onClick={close}
              >
                Sign in
              </Link>
              <Link href="/signup" className="button" onClick={close}>
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
