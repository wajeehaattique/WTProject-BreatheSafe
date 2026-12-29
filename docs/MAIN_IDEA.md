# BreatheSafe: main idea

**Is the air safe for you today?**

## The problem

Weather apps show an air quality number, such as "AQI 209". Many people don't know what that number means for them. Air that is acceptable for a healthy adult can be harmful for a child or someone with asthma.

## Our solution

BreatheSafe turns the number into a personal answer. The user enters:

1. their city
2. who it is for, such as a child, an elderly person or someone with asthma
3. what they want to do, such as walk, exercise or play sports

The website replies with **Safe**, **Be careful** or **Avoid**, gives a short reason, and shows the cleanest time to go out in the next 24 hours.

## Example

A parent in Lahore wants to know if their child with asthma can play outside. The AQI is 209, so BreatheSafe says **Avoid**. It also shows the cleanest hours, and says clearly if even those are not safe.

## Who it helps

- Parents and schools
- Elderly people, pregnant women, and people with asthma or heart disease
- People who exercise or work outdoors

## How it is different

Some weather apps show air quality, and some give general health tips. BreatheSafe focuses on one personal decision: *can I do this today, and when?*

## The website in three parts

| Part | Owner |
|---|---|
| 1. Search and choices | Wajeeha |
| 2. Answer and air quality cards | Kainnat |
| 3. 24-hour forecast and best time, plus the backend | Hussain (backend) |

## How it works

1. The website sends the city, person and activity to our Python backend.
2. The backend gets air quality data from Open-Meteo, which is free for non-commercial use and needs no key.
3. The backend applies rules based on US EPA guidance and sends back the answer.
4. The website displays the answer, the cards and the chart.

**Technology:** Next.js, Chart.js, Python, Flask and the Open-Meteo API. No machine learning is needed.

## Limits

The advice is general information and does not replace a doctor. Air quality values are model estimates for the area, not readings from the user's street.
