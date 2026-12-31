-- BreatheSafe database. Run this once in Supabase: SQL Editor > New query.
-- It is safe to run again.
--
-- Supabase keeps emails and passwords in its own protected table (auth.users).
-- "profiles" keeps the details that our website shows.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null default '',
  full_name text not null default '' check (char_length(full_name) <= 80),
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now(),
  last_sign_in_at timestamptz
);

-- 1. Fill the table automatically -------------------------------------------

-- Private: the website can't call functions in this schema directly.
create schema if not exists private;

-- Makes a profile for every new account. The role is never taken from the
-- sign-up form, so nobody can sign up as an admin.
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, created_at, last_sign_in_at)
  values (
    new.id,
    coalesce(new.email, ''),
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 80),
    new.created_at,
    new.last_sign_in_at
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- Keeps the email and the last sign-in time up to date.
create or replace function private.handle_user_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.profiles
  set email = coalesce(new.email, ''), last_sign_in_at = new.last_sign_in_at
  where id = new.id;
  return new;
end;
$$;

drop trigger if exists on_auth_user_updated on auth.users;
create trigger on_auth_user_updated
  after update of email, last_sign_in_at on auth.users
  for each row execute function private.handle_user_update();

-- Adds accounts that were made before this file was run.
insert into public.profiles (id, email, full_name, created_at, last_sign_in_at)
select
  id,
  coalesce(email, ''),
  left(coalesce(raw_user_meta_data ->> 'full_name', ''), 80),
  created_at,
  last_sign_in_at
from auth.users
on conflict (id) do nothing;

-- 2. Decide who can see what -------------------------------------------------

-- Reads the role as the table owner, so the rule below doesn't check itself.
create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke all on all functions in schema private from public;
grant usage on schema private to authenticated;
grant execute on function private.is_admin() to authenticated;

alter table public.profiles enable row level security;

-- Visitors get nothing. Users can read rows, but can change only their name.
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;

drop policy if exists "Read own profile, or all as admin" on public.profiles;
create policy "Read own profile, or all as admin"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id or (select private.is_admin()));

drop policy if exists "Change own profile" on public.profiles;
create policy "Change own profile"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);
