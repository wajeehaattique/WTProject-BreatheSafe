# BreatheSafe backend

A small Flask API with two endpoints:

- `GET /api/air?city=Lahore&person=asthma&activity=exercise` gives the answer for one person
- `GET /api/cities` gives the AQI now in six cities, for the home page

You need Python 3.10 or newer. No API key is needed.

## Run it (Windows PowerShell)

```powershell
cd backend
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```

It runs at http://127.0.0.1:5000

## Connect the frontend

Create `frontend/.env.local` with this line, then restart `npm run dev`:

```
BACKEND_URL=http://127.0.0.1:5000
```

## Run the tests

```powershell
.venv\Scripts\python -m pytest
```

## Files

| File | What it does |
|---|---|
| `app.py` | Checks the input and sends the answer |
| `open_meteo.py` | Gets the city location and air quality from Open-Meteo |
| `advice.py` | Turns the AQI into a category and advice, based on US EPA guides |
| `forecast.py` | Builds the 24-hour forecast and finds the cleanest two hours |
| `cities.py` | Gets the AQI for the home page cities and keeps it for 10 minutes |
