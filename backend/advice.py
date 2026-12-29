"""Turns an AQI value into a category and simple advice.

The rules follow two US EPA guides:
- Air Quality Guide for Particle Pollution (EPA-452/F-23-002)
  https://document.airnow.gov/air-quality-guide-for-particle-pollution.pdf
- Air Quality and Outdoor Activity Guidance for Schools (EPA-456/F-14-003)
  https://document.airnow.gov/air-quality-and-outdoor-guidance-for-schools.pdf

The EPA guides don't use the words safe, careful and avoid. Putting their
advice into those three levels is our own simplification.
"""

PERSONS = ("adult", "child", "elderly", "pregnant", "asthma", "heart")
ACTIVITIES = ("walk", "exercise", "school", "outdoor_work", "sports")

# Highest AQI in each category. Anything above 300 is Hazardous.
CATEGORIES = (
    (50, "Good"),
    (100, "Moderate"),
    (150, "Unhealthy for sensitive groups"),
    (200, "Unhealthy"),
    (300, "Very unhealthy"),
)

# Long or intense activities. Walking and going to school count as light.
HARD_ACTIVITIES = ("exercise", "outdoor_work", "sports")

TITLES = {
    "safe": "Good time to go out",
    "careful": "Take it easy outside",
    "avoid": "Not safe now",
}

MESSAGES = {
    "safe": {
        "walk": "Enjoy your walk.",
        "exercise": "You can exercise outdoors.",
        "school": "Going to school is fine.",
        "outdoor_work": "You can work outdoors.",
        "sports": "You can play outdoors.",
    },
    "careful": {
        "walk": "Keep the walk short and easy.",
        "exercise": "Make it shorter and easier, and take more breaks.",
        "school": "Keep the trip short and easy.",
        "outdoor_work": "Do lighter work and take more breaks.",
        "sports": "Play for less time and take more breaks.",
    },
    "avoid": {
        "walk": "Walk indoors, or wait until the air is better.",
        "exercise": "Exercise indoors, or wait until the air is better.",
        "school": "Spend as little time outside as you can, and keep activities indoors.",
        "outdoor_work": "Move the work indoors, or to a time when the air is better.",
        "sports": "Play indoors, or move the game to another time.",
    },
}

PERSON_NOTES = {
    "asthma": "Follow your asthma action plan and keep your quick-relief medicine with you.",
    "heart": "If you feel palpitations, shortness of breath or unusual tiredness, contact your doctor.",
}
SYMPTOMS_NOTE = "Watch for coughing or shortness of breath."
HAZARDOUS_NOTE = "Stay indoors and keep activity low."


def get_category(aqi):
    for highest, name in CATEGORIES:
        if aqi <= highest:
            return name
    return "Hazardous"


def is_sensitive(person, activity):
    # EPA also counts outdoor workers as a sensitive group.
    return person != "adult" or activity == "outdoor_work"


def get_level(aqi, person, activity):
    """Returns "safe", "careful" or "avoid"."""
    sensitive = is_sensitive(person, activity)
    hard = activity in HARD_ACTIVITIES

    if aqi <= 100:
        return "safe"
    if aqi <= 150:
        return "careful" if sensitive else "safe"
    if aqi <= 200:
        return "avoid" if sensitive and hard else "careful"
    if aqi <= 300:
        return "avoid" if sensitive or hard else "careful"
    return "avoid"


def get_advice(aqi, person, activity):
    level = get_level(aqi, person, activity)
    message = [MESSAGES[level][activity]]

    if is_sensitive(person, activity):
        if aqi > 300:
            message.append(HAZARDOUS_NOTE)
        if aqi > 100 and person in PERSON_NOTES:
            message.append(PERSON_NOTES[person])
        elif aqi > 50:
            message.append(SYMPTOMS_NOTE)

    return {"level": level, "title": TITLES[level], "message": " ".join(message)}
