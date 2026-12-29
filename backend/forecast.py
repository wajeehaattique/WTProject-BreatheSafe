"""Prepares the 24-hour forecast and finds the cleanest time to go out."""

import math
from datetime import datetime, timedelta

from advice import get_level


def build_forecast(hourly):
    """Joins Open-Meteo's separate time and AQI lists into one list."""
    return [
        {"time": time, "aqi": aqi}
        for time, aqi in zip(hourly["time"], hourly["us_aqi"])
    ]


def find_best_time(forecast, person, activity):
    """Returns the cleanest two hours in a row, or None if data is missing.

    If two times are equally clean, the earlier one wins.
    """
    best = None
    for first, second in zip(forecast, forecast[1:]):
        if first["aqi"] is None or second["aqi"] is None:
            continue
        # Round up, so the air never looks cleaner than it is.
        average = math.ceil((first["aqi"] + second["aqi"]) / 2)
        if best is None or average < best["aqi"]:
            best = {"start": first["time"], "last_hour": second["time"], "aqi": average}

    if best is None:
        return None

    # The second value covers one full hour, so the end is one hour later.
    end = datetime.fromisoformat(best["last_hour"]) + timedelta(hours=1)
    return {
        "start": best["start"],
        "end": end.strftime("%Y-%m-%dT%H:%M"),
        "aqi": best["aqi"],
        "level": get_level(best["aqi"], person, activity),
    }
