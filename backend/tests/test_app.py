import pytest
import requests

import open_meteo
from app import app

CITY = {"results": [{"name": "Lahore", "country": "Pakistan", "latitude": 31.5, "longitude": 74.3}]}


def air_data(aqi=209):
    return {
        "timezone": "Asia/Karachi",
        "current": {"us_aqi": aqi, "pm2_5": 111.3, "pm10": None},
        "hourly": {
            "time": [f"2026-12-29T{h:02d}:00" for h in range(24)],
            "us_aqi": [150 + h for h in range(24)],
        },
    }


class FakeResponse:
    def __init__(self, body, status=200):
        self.body = body
        self.status = status

    def raise_for_status(self):
        if self.status >= 400:
            raise requests.HTTPError(str(self.status))

    def json(self):
        return self.body


@pytest.fixture
def client():
    return app.test_client()


@pytest.fixture
def fake_api(monkeypatch):
    """Replaces Open-Meteo, so the tests don't need the internet."""

    def set_answers(city=CITY, air=None, status=200):
        def fake_get(url, params, timeout):
            body = city if url == open_meteo.GEOCODING_URL else air or air_data()
            return FakeResponse(body, status)

        monkeypatch.setattr(open_meteo.requests, "get", fake_get)

    return set_answers


GOOD_URL = "/api/air?city=Lahore&person=asthma&activity=exercise"


def test_answer_has_the_agreed_shape(client, fake_api):
    fake_api()
    response = client.get(GOOD_URL)
    body = response.get_json()
    assert response.status_code == 200
    assert list(body) == [
        "source", "city", "country", "timezone", "current", "advice", "best_time", "forecast",
    ]
    assert body["source"] == "open-meteo"
    assert body["current"] == {
        "aqi": 209, "category": "Very unhealthy", "pm2_5": 111.3, "pm10": None,
    }
    assert body["advice"]["level"] == "avoid"
    assert len(body["forecast"]) == 24


@pytest.mark.parametrize(
    "query",
    [
        "", "city=+&person=adult&activity=walk", "city=Lahore&activity=walk",
        "city=Lahore&person=adult", "city=Lahore&person=dog&activity=walk",
        f"city={'a' * 101}&person=adult&activity=walk",
    ],
)
def test_wrong_input(client, query):
    response = client.get(f"/api/air?{query}")
    assert response.status_code == 400
    assert response.get_json()["error"]["code"] == "invalid_input"


def test_unknown_city(client, fake_api):
    fake_api(city={"generationtime_ms": 0.1})
    response = client.get(GOOD_URL)
    assert response.status_code == 404
    assert response.get_json()["error"]["code"] == "city_not_found"


def test_open_meteo_error(client, fake_api):
    fake_api(status=500)
    assert client.get(GOOD_URL).status_code == 502


def test_open_meteo_timeout(client, monkeypatch):
    def slow(*args, **kwargs):
        raise requests.Timeout()

    monkeypatch.setattr(open_meteo.requests, "get", slow)
    assert client.get(GOOD_URL).status_code == 502


def test_missing_current_aqi(client, fake_api):
    fake_api(air=air_data(aqi=None))
    assert client.get(GOOD_URL).status_code == 502
