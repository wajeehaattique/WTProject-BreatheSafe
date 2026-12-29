# BreatheSafe backend

A small Flask API with one endpoint: `GET /api/air?city=Lahore&person=asthma&activity=exercise`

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
