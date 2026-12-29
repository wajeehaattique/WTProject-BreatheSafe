import pytest

from advice import ACTIVITIES, PERSONS, get_advice, get_category, get_level


@pytest.mark.parametrize(
    "aqi, category",
    [
        (0, "Good"), (50, "Good"),
        (51, "Moderate"), (100, "Moderate"),
        (101, "Unhealthy for sensitive groups"), (150, "Unhealthy for sensitive groups"),
        (151, "Unhealthy"), (200, "Unhealthy"),
        (201, "Very unhealthy"), (300, "Very unhealthy"),
        (301, "Hazardous"), (600, "Hazardous"),
    ],
)
def test_category_limits(aqi, category):
    assert get_category(aqi) == category


@pytest.mark.parametrize(
    "aqi, person, activity, level",
    [
        (100, "asthma", "exercise", "safe"),
        (101, "adult", "exercise", "safe"),
        (101, "child", "walk", "careful"),
        (101, "adult", "outdoor_work", "careful"),
        (151, "adult", "walk", "careful"),
        (151, "adult", "sports", "careful"),
        (151, "asthma", "walk", "careful"),
        (151, "asthma", "exercise", "avoid"),
        (201, "adult", "walk", "careful"),
        (201, "adult", "exercise", "avoid"),
        (201, "elderly", "walk", "avoid"),
        (301, "adult", "walk", "avoid"),
    ],
)
def test_level_follows_epa_guide(aqi, person, activity, level):
    assert get_level(aqi, person, activity) == level


def test_worse_air_never_gives_easier_advice():
    order = ["safe", "careful", "avoid"]
    for person in PERSONS:
        for activity in ACTIVITIES:
            levels = [order.index(get_level(aqi, person, activity)) for aqi in range(501)]
            assert levels == sorted(levels)


def test_every_choice_has_advice():
    for person in PERSONS:
        for activity in ACTIVITIES:
            for aqi in (25, 75, 125, 175, 250, 400):
                advice = get_advice(aqi, person, activity)
                assert advice["title"] and advice["message"]


def test_person_notes():
    assert "asthma action plan" in get_advice(160, "asthma", "walk")["message"]
    assert "contact your doctor" in get_advice(160, "heart", "walk")["message"]
    assert "asthma" not in get_advice(160, "adult", "walk")["message"]
