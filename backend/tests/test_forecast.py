from forecast import find_best_time


def hours(*values):
    return [{"time": f"2026-12-29T{i + 20:02d}:00", "aqi": v} for i, v in enumerate(values)]


def test_finds_cleanest_two_hours():
    best = find_best_time(hours(90, 40, 45, 80), "adult", "walk")
    assert best == {
        "start": "2026-12-29T21:00", "end": "2026-12-29T23:00", "aqi": 43, "level": "safe",
    }


def test_end_can_be_the_next_day():
    assert find_best_time(hours(90, 80, 40, 40), "adult", "walk")["end"] == "2026-12-30T00:00"


def test_earlier_time_wins_a_tie():
    assert find_best_time(hours(50, 50, 50), "adult", "walk")["start"] == "2026-12-29T20:00"


def test_skips_missing_values():
    best = find_best_time(hours(10, None, 60, 70), "adult", "walk")
    assert best["start"] == "2026-12-29T22:00"


def test_no_usable_hours():
    assert find_best_time(hours(None, 10, None), "adult", "walk") is None
    assert find_best_time([], "adult", "walk") is None


def test_cleanest_time_can_still_be_unsafe():
    assert find_best_time(hours(210, 205), "asthma", "walk")["level"] == "avoid"
