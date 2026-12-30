const DAY = 24 * 60 * 60 * 1000;
const MAX_USERS = 1000;

// Gets the newest users. The database only answers this for an admin.
export async function fetchUsers(supabase) {
  const { data, error, count } = await supabase
    .from("profiles")
    .select("id, full_name, email, role, created_at, last_sign_in_at", {
      count: "exact",
    })
    .order("created_at", { ascending: false })
    .limit(MAX_USERS);

  if (error) throw error;
  return { users: data, total: count };
}

export function countSince(users, field, days) {
  const start = Date.now() - days * DAY;
  return users.filter((user) => user[field] && new Date(user[field]) >= start)
    .length;
}

// Counts the new accounts on each of the last days, oldest day first.
export function countByDay(users, days) {
  const result = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const key = date.toDateString();
    result.push({
      label: date.toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      count: users.filter(
        (user) => new Date(user.created_at).toDateString() === key
      ).length,
    });
  }
  return result;
}
