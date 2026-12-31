"use client";

import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
} from "chart.js";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { countByDay, countSince, fetchUsers } from "@/lib/adminData";
import { formatDate } from "@/lib/formatDate";
import { supabase } from "@/lib/supabase";
import { useAuth } from "./AuthProvider";
import styles from "./AdminPage.module.css";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

const CHART_DAYS = 14;

const CHART_OPTIONS = {
  animation: false,
  maintainAspectRatio: false,
  plugins: { tooltip: { displayColors: false } },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: "#4a606a", maxRotation: 0, autoSkipPadding: 12 },
    },
    y: {
      beginAtZero: true,
      suggestedMax: 5,
      border: { display: false },
      grid: { color: "#dbe5e9" },
      ticks: { color: "#4a606a", precision: 0 },
    },
  },
};

function Count({ label, value }) {
  return (
    <div className={`card ${styles.count}`}>
      <p className="muted">{label}</p>
      <p className={styles.number}>{value}</p>
    </div>
  );
}

function SignUpChart({ users }) {
  const days = countByDay(users, CHART_DAYS);
  const total = days.reduce((sum, { count }) => sum + count, 0);

  return (
    <section className="card">
      <h2>New accounts in the last {CHART_DAYS} days</h2>
      <div className={styles.chart}>
        <Bar
          role="img"
          aria-label={`Bar chart: ${total} new accounts in ${CHART_DAYS} days. The table below lists every user.`}
          options={CHART_OPTIONS}
          data={{
            labels: days.map(({ label }) => label),
            datasets: [
              {
                label: "New accounts",
                data: days.map(({ count }) => count),
                backgroundColor: "#0b5a6d",
                borderRadius: 4,
                maxBarThickness: 24,
              },
            ],
          }}
        />
      </div>
    </section>
  );
}

function UserTable({ users }) {
  const [search, setSearch] = useState("");
  const text = search.trim().toLowerCase();
  const found = users.filter(({ full_name, email }) =>
    `${full_name} ${email}`.toLowerCase().includes(text)
  );

  return (
    <section className="card">
      <h2>Users</h2>
      <label className={styles.search}>
        Search by name or email
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>
      <p role="status" className="muted">
        Showing {found.length} of {users.length}
      </p>
      {/* On a phone the table scrolls sideways inside this box. */}
      <div className={styles.scroll} tabIndex={0} role="region" aria-label="Users">
        <table>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Joined</th>
              <th scope="col">Last sign-in</th>
              <th scope="col">Role</th>
            </tr>
          </thead>
          <tbody>
            {found.map((user) => (
              <tr key={user.id}>
                <td>{user.full_name || "No name"}</td>
                <td>{user.email}</td>
                <td>{formatDate(user.created_at)}</td>
                <td>{formatDate(user.last_sign_in_at)}</td>
                <td>{user.role === "admin" ? "Admin" : "User"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// Shows who signed up. Hiding this page is not what protects the data:
// the database rules only give the user list to an admin.
export default function AdminPage() {
  const { profile } = useAuth();
  const [result, setResult] = useState(null);
  const [failed, setFailed] = useState(false);
  const isAdmin = profile?.role === "admin";

  useEffect(() => {
    if (!isAdmin) return;
    fetchUsers(supabase)
      .then(setResult)
      .catch(() => setFailed(true));
  }, [isAdmin]);

  let content;
  if (!supabase) {
    content = <p>The user list needs the Supabase database.</p>;
  } else if (failed || profile?.failed) {
    content = <p role="alert">We couldn&apos;t load the users. Please try again later.</p>;
  } else if (profile && !isAdmin) {
    content = <p>Only an admin can open this page.</p>;
  } else if (!result) {
    content = <p role="status">Loading...</p>;
  } else {
    const { users, total } = result;
    content = (
      <>
        <div className={styles.counts}>
          <Count label="All users" value={total} />
          <Count
            label="Joined in the last 7 days"
            value={countSince(users, "created_at", 7)}
          />
          <Count
            label="Signed in during the last 7 days"
            value={countSince(users, "last_sign_in_at", 7)}
          />
        </div>
        <SignUpChart users={users} />
        <UserTable users={users} />
      </>
    );
  }

  return (
    <main>
      <h1>Admin</h1>
      {content}
    </main>
  );
}
