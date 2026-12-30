# BreatheSafe

**Is the air safe for you today?**

BreatheSafe is our Web Technologies project. You choose a city, who it is for and an activity. The website answers Safe, Be careful or Avoid, and shows the cleanest time to go out in the next 24 hours.

## Team

| Part | Owner |
|---|---|
| Search and choices, base project | Wajeeha |
| Answer and air quality cards | Kainat |
| 24-hour forecast, backend, home page and accounts | Hussain |

## Technology

Next.js and Chart.js for the frontend. Python, Flask and the Open-Meteo API for the backend. Supabase for accounts.

## Run the website

You need [Node.js](https://nodejs.org/) 20.9 or newer. To check your version, run `node --version`.

From the project folder, run:

```
cd frontend
npm install
npm run dev
```

Then open http://localhost:3000. To stop the website, press Ctrl+C.

If PowerShell blocks `npm`, use `npm.cmd` instead.

### Connect the backend

Without a backend, the website uses sample data for Lahore only. Other cities show "city not found".

To use the real backend:

1. Open a second terminal in the project folder and start the backend. You need [Python](https://www.python.org/downloads/) 3.10 or newer.

   ```
   cd backend
   python -m venv .venv
   .venv\Scripts\python -m pip install -r requirements.txt
   .venv\Scripts\python app.py
   ```

   Keep this terminal open. On Mac or Linux, use `python3` in the second line and `.venv/bin/python` in the last two. No API key is needed.

2. Create a file named `.env.local` in the `frontend` folder with this line:

   ```
   BACKEND_URL=http://127.0.0.1:5000
   ```

3. Stop the website and run `npm run dev` again.

4. Search for a city other than Lahore, such as Karachi. If you see an answer without the "Sample data" badge, the backend is connected.

Never commit `.env.local`. Git already ignores it.

After the first time, you only need `.venv\Scripts\python app.py` in `backend` and `npm run dev` in `frontend`.

### Connect the accounts

People must sign in before they can check the air. This needs a free [Supabase](https://supabase.com/) project. Until it is connected, these pages say "Accounts are not connected yet". While you run `npm run dev`, you can still open them with **Preview this page**.

1. Make a new project in Supabase.
2. Open **SQL Editor**, paste everything from [schema.sql](supabase/schema.sql) and run it.
3. In **Authentication > Sign In / Providers**, turn off **Confirm email** and save. Supabase's built-in email service only sends to members of your Supabase team, so other people would never get the link. For the same reason, "Forgot your password?" only works for the team until you add your own email service.
4. In **Authentication > URL Configuration**, set the Site URL to `http://localhost:3000` and add `http://localhost:3000/**` to the Redirect URLs. After you publish the website, add its address too.
5. Add these two lines to `frontend/.env.local`, with the values from your Supabase project:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
   ```

   Use the **publishable** key. Never use the secret or `service_role` key here, because everyone can see the values in a website.

6. Stop the website and run `npm run dev` again. Then sign up.

### Make an admin

The admin page shows who signed up and when they last signed in.

1. Sign up on the website.
2. In the Supabase SQL Editor, run [make_admin.sql](supabase/make_admin.sql) with your own email. Don't save your email in the file.
3. Reload the website. **Admin** is now in the menu.

### If something goes wrong

| Problem | What to do |
|---|---|
| "Python was not found" | Install Python, then open a new terminal. |
| "Something went wrong. Please try again." | Check that the backend is still running. |
| "Accounts are not connected yet" | Check the two Supabase lines in `frontend/.env.local`, then restart `npm run dev`. |
| Only Lahore works | Check `frontend/.env.local`, then restart `npm run dev`. |

For the backend tests and files, see the [backend README](backend/README.md).

## Read first

- [Main idea](docs/MAIN_IDEA.md)
- [Project rules](docs/RULES.md)

This project was previously called SubSentix.
