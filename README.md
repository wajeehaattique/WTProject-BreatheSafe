# BreatheSafe

**Is the air safe for you today?**

BreatheSafe is our Web Technologies project. You choose a city, who it is for and an activity. The website answers Safe, Be careful or Avoid, and shows the cleanest time to go out in the next 24 hours.

## Team

| Part | Owner |
|---|---|
| Search and choices, base project | Wajeeha |
| Answer and air quality cards | Kainat |
| 24-hour forecast and backend | Hussain |

## Technology

Next.js and Chart.js for the frontend. Python, Flask and the Open-Meteo API for the backend.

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

1. Start the backend.
2. Create a file named `.env.local` in the `frontend` folder with this line:

   ```
   BACKEND_URL=http://127.0.0.1:5000
   ```

3. Stop the website and run `npm run dev` again.

Never commit `.env.local`. Git already ignores it.

## Read first

- [Main idea](docs/MAIN_IDEA.md)
- [Project rules](docs/RULES.md)

This project was previously called SubSentix.
