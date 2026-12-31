"""BreatheSafe backend.

GET /api/air?city=&person=&activity=   the answer for one city and person
GET /api/cities                        the AQI now in six cities, for the home page
"""

from flask import Flask, jsonify, request

from advice import ACTIVITIES, PERSONS, get_advice, get_category
from cities import get_cities
from forecast import build_forecast, find_best_time
from open_meteo import OpenMeteoError, find_city, get_air_quality

MAX_CITY_LENGTH = 100
NO_DATA_MESSAGE = "Air quality data is not available right now. Please try again later."

app = Flask(__name__)
app.json.sort_keys = False


def error(status, code, message):
    return jsonify({"error": {"code": code, "message": message}}), status


@app.get("/api/air")
def air():
    city = request.args.get("city", "").strip()
    person = request.args.get("person")
    activity = request.args.get("activity")

    if not city:
        return error(400, "invalid_input", "Please enter a city.")
    if len(city) > MAX_CITY_LENGTH:
        return error(400, "invalid_input", "That city name is too long.")
    if person not in PERSONS:
        return error(400, "invalid_input", "Please choose who it is for.")
    if activity not in ACTIVITIES:
        return error(400, "invalid_input", "Please choose an activity.")

    try:
        place = find_city(city)
        if place is None:
            return error(404, "city_not_found", "We couldn't find that city.")

        data = get_air_quality(place["latitude"], place["longitude"])
        current = data["current"]
        aqi = current["us_aqi"]
        if aqi is None:
            raise OpenMeteoError("No current AQI for this place")
        forecast = build_forecast(data["hourly"])
    except (OpenMeteoError, KeyError) as problem:
        app.logger.error("Open-Meteo problem: %r", problem)
        return error(502, "air_data_unavailable", NO_DATA_MESSAGE)

    return jsonify(
        {
            "source": "open-meteo",
            "city": place["name"],
            "country": place.get("country", ""),
            "timezone": data.get("timezone", ""),
            "current": {
                "aqi": aqi,
                "category": get_category(aqi),
                "pm2_5": current.get("pm2_5"),
                "pm10": current.get("pm10"),
            },
            "advice": get_advice(aqi, person, activity),
            "best_time": find_best_time(forecast, person, activity),
            "forecast": forecast,
        }
    )


@app.get("/api/cities")
def cities():
    try:
        return jsonify({"source": "open-meteo", "cities": get_cities()})
    except (OpenMeteoError, KeyError, TypeError) as problem:
        app.logger.error("Open-Meteo problem: %r", problem)
        return error(502, "air_data_unavailable", NO_DATA_MESSAGE)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
