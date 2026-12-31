"""The cities shown on the home page, with their air quality right now."""

import time

from advice import get_category
from open_meteo import OpenMeteoError, get_current_air

# Coordinates from Open-Meteo's geocoding API.
CITIES = (
    ("Lahore", 31.558, 74.35071),
    ("Karachi", 24.8608, 67.0104),
    ("Islamabad", 33.72148, 73.04329),
    ("Peshawar", 34.008, 71.57849),
    ("Quetta", 30.18414, 67.00141),
    ("Multan", 30.19679, 71.47824),
)

# Open-Meteo updates once an hour, so asking on every visit is wasteful.
CACHE_SECONDS = 600
_cache = {"time": None, "cities": None}


def get_cities():
    """Returns each city with its AQI, most polluted first."""
    now = time.monotonic()
    if _cache["time"] is not None and now - _cache["time"] < CACHE_SECONDS:
        return _cache["cities"]

    answers = get_current_air([city[1] for city in CITIES], [city[2] for city in CITIES])
    if len(answers) != len(CITIES):
        raise OpenMeteoError("Wrong number of cities in the answer")

    cities = []
    for (name, _, _), answer in zip(CITIES, answers):
        aqi = answer["current"]["us_aqi"]
        if aqi is not None:
            cities.append({"name": name, "aqi": aqi, "category": get_category(aqi)})
    if not cities:
        raise OpenMeteoError("No AQI for any city")

    cities.sort(key=lambda city: city["aqi"], reverse=True)
    _cache.update(time=now, cities=cities)
    return cities
