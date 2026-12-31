"""Gets city locations and air quality from Open-Meteo (no API key needed)."""

import requests

GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
AIR_QUALITY_URL = "https://air-quality-api.open-meteo.com/v1/air-quality"
TIMEOUT_SECONDS = 6


class OpenMeteoError(Exception):
    """Open-Meteo didn't answer, or its answer can't be used."""


def _get_json(url, params):
    try:
        response = requests.get(url, params=params, timeout=TIMEOUT_SECONDS)
        response.raise_for_status()
        return response.json()
    except (requests.RequestException, ValueError) as error:
        raise OpenMeteoError(str(error)) from error


def find_city(name):
    """Returns the best match for a city name, or None if there isn't one."""
    data = _get_json(
        GEOCODING_URL,
        {"name": name, "count": 1, "language": "en", "format": "json"},
    )
    # When nothing matches, Open-Meteo leaves "results" out completely.
    results = data.get("results")
    return results[0] if results else None


def get_air_quality(latitude, longitude):
    """Returns the air quality now and for the next 24 hours, in local time."""
    return _get_json(
        AIR_QUALITY_URL,
        {
            "latitude": latitude,
            "longitude": longitude,
            "current": "us_aqi,pm2_5,pm10",
            "hourly": "us_aqi",
            "forecast_hours": 24,
            "timezone": "auto",
        },
    )


def get_current_air(latitudes, longitudes):
    """Returns a list with the current AQI for several places at once."""
    return _get_json(
        AIR_QUALITY_URL,
        {
            "latitude": ",".join(str(value) for value in latitudes),
            "longitude": ",".join(str(value) for value in longitudes),
            "current": "us_aqi",
            "timezone": "auto",
        },
    )
