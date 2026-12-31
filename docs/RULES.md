# BreatheSafe: project rules

BreatheSafe tells a person whether the air is safe for **them** and for **what they want to do**, and the best time to go out today.

## 1. Scope

**We build:** city search, person and activity choice, a clear answer (Safe / Be careful / Avoid), air quality cards, and a 24-hour chart with the best time. Also a home page, an air quality guide, about and privacy pages, accounts, and an admin page that lists the users.

**We don't build:** maps, machine learning or other extra pages.

## 2. Who owns what

| Part | Owner | Files |
|---|---|---|
| 1. Search and choices | Wajeeha | `frontend/components/SearchForm.js`, plus the base project (`app/`, `lib/`) |
| 2. Answer and air quality cards | Kainat | `frontend/components/AdviceCard.js`, `frontend/components/AirCards.js` |
| 3. 24-hour forecast and backend | Hussain (backend) | `frontend/components/ForecastChart.js`, `backend/` |
| 4. Home page, accounts and admin | Hussain | `frontend/app/` pages, `frontend/components/` files for them, `supabase/` |

Change only your own files. If you need a change in someone else's, ask on their Trello card.

## 3. Code rules

- Frontend: JavaScript, Next.js and Chart.js. Backend: Python and Flask.
- The backend does all calculations and advice. The frontend only displays the result.
- For air quality, the frontend calls only our own `/api/air` and `/api/cities`, never Open-Meteo directly.
- Accounts use Supabase. The rules in `supabase/schema.sql` protect user data, not the page that shows it.
- People must sign in before they can check the air. Change this only if all three of us agree.
- Never save who a person checks the air for. It can show a health condition.
- Always show a message for loading, errors and "city not found".
- Never show made-up data as real. Mock data must have a "Sample data" badge.

## 4. API contract

`GET /api/air?city=Lahore&person=asthma&activity=exercise`

- `person`: `adult`, `child`, `elderly`, `pregnant`, `asthma`, `heart`
- `activity`: `walk`, `exercise`, `school`, `outdoor_work`, `sports`

```json
{
  "source": "open-meteo",
  "city": "Lahore",
  "country": "Pakistan",
  "timezone": "Asia/Karachi",
  "current": { "aqi": 209, "category": "Very unhealthy", "pm2_5": 111.3, "pm10": 114.3 },
  "advice": {
    "level": "avoid",
    "title": "Not safe now",
    "message": "Exercise indoors today."
  },
  "best_time": { "start": "2026-12-29T14:00", "end": "2026-12-29T16:00", "aqi": 158, "level": "avoid" },
  "forecast": [ { "time": "2026-12-29T12:00", "aqi": 171 } ]
}
```

- `source` is `"open-meteo"` or `"sample"`.
- `level` is `safe`, `careful` or `avoid`.
- `forecast` has the next 24 hours. Times are the city's local time.
- `best_time` is the cleanest two hours in the forecast. If its `level` is `avoid`, say "Cleanest time, but still not safe".

`GET /api/cities` gives the air right now in six cities, worst first. The home page uses it.

```json
{
  "source": "open-meteo",
  "cities": [ { "name": "Lahore", "aqi": 164, "category": "Unhealthy" } ]
}
```

Errors: `{ "error": { "code": "city_not_found", "message": "We couldn't find that city." } }` with status 404. Use 400 for missing or wrong input and 502 if Open-Meteo fails.

## 5. Health advice rules

| AQI (US) | Category |
|---|---|
| 0–50 | Good |
| 51–100 | Moderate |
| 101–150 | Unhealthy for sensitive groups |
| 151–200 | Unhealthy |
| 201–300 | Very unhealthy |
| 301+ | Hazardous |

- Take advice wording from the US EPA guidance at airnow.gov. Don't invent medical advice.
- Always show: "General information only. Ask a doctor about your own health."
- Credit Open-Meteo in the page footer.

## 6. Git rules

- Never work on `main`. Use a branch such as `feat/search-form`.
- Run `git pull` on `main` before starting.
- Commit messages: `feat(frontend): add search form`.
- Wajeeha merges frontend PRs. Hussain merges backend PRs.
- Never commit `node_modules`, `.env` files, passwords or the Supabase secret key.

## 7. Using Claude

- Each member uses their own Claude and GitHub accounts.
- Tell Claude to read this file first, and to change only your files.
- Read and understand the code before you commit it. You may have to explain it.

## 8. Trello rules

- Move your card when you start and when you finish.
- One card in Doing per person.
- Ask questions on the card, not in private chats.
- Stop adding features at midday on 30 December. We all agreed to one exception: the home page, accounts and admin page (pull request 9).
