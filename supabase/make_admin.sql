-- Makes one person an admin. Sign up on the website first, then put that
-- email here and run this in the Supabase SQL Editor.
-- Don't commit your real email. The project is public on GitHub.

update public.profiles
set role = 'admin'
where email = 'YOUR_EMAIL_HERE';
