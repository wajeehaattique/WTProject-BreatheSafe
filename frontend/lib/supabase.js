import { createClient } from "@supabase/supabase-js";

// Both values are safe in the browser. The rules in supabase/schema.sql decide
// what each user can read. Never put the secret or service_role key here.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// null until the two values are added to .env.local.
export const supabase = url && key ? createClient(url, key) : null;
