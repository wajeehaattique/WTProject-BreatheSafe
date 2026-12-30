import pytest

import cities
from app import app
from open_meteo import OpenMeteoError


@pytest.fixture(autouse=True)
def empty_cache(monkeypatch):
    monkeypatch.setattr(cities, "_cache", {"time": None, "cities": None})


def fake_air(monkeypatch, values):
    calls = []

    def answer(latitudes, longitudes):
        calls.append(1)
        return [{"current": {"us_aqi": value}} for value in values]

    monkeypatch.setattr(cities, "get_current_air", answer)
    return calls


def test_most_polluted_city_comes_first(monkeypatch):
    fake_air(monkeypatch, [180, 60, 150, 155, 40, None])
    body = app.test_client().get("/api/cities").get_json()
    assert [city["aqi"] for city in body["cities"]] == [180, 155, 150, 60, 40]
    assert body["cities"][0] == {"name": "Lahore", "aqi": 180, "category": "Unhealthy"}


def test_second_visit_uses_saved_answer(monkeypatch):
    calls = fake_air(monkeypatch, [1, 2, 3, 4, 5, 6])
    cities.get_cities()
    cities.get_cities()
    assert len(calls) == 1


def test_open_meteo_problem(monkeypatch):
    def broken(latitudes, longitudes):
        raise OpenMeteoError("down")

    monkeypatch.setattr(cities, "get_current_air", broken)
    assert app.test_client().get("/api/cities").status_code == 502


def test_no_values_at_all(monkeypatch):
    fake_air(monkeypatch, [None] * 6)
    assert app.test_client().get("/api/cities").status_code == 502
