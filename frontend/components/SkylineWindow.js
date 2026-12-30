"use client";

import { useState } from "react";
import { useCities } from "@/lib/useCities";
import styles from "./SkylineWindow.module.css";

// An AQI of 300 or more hides almost everything.
function getHaze(aqi) {
  return Math.min(aqi / 300, 1);
}

// A drawn skyline. Buildings further away disappear first, as in real haze.
function Skyline({ haze }) {
  const layer = (strength) => ({ opacity: 1 - haze * strength });

  return (
    <svg
      className={styles.skyline}
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      {/* Dusty sky, with blue sky on top that fades as the haze grows */}
      <rect width="640" height="400" fill="#dcc193" />
      <rect width="640" height="400" fill="#a9d8ea" style={layer(1)} />
      <circle cx="500" cy="92" r="38" fill="#ffc531" style={layer(0.75)} />

      {/* Hills and far towers */}
      <g fill="#7fb0c2" style={layer(0.97)}>
        <path d="M0 270 90 205l80 50 95-75 110 80 90-55 175 80v145H0z" />
        <path d="M60 200h26v120H60zM118 170h22v150h-22zM410 160h28v160h-28zM452 190h34v130h-34zM560 150h24v170h-24z" />
      </g>

      {/* Mosque with a large dome and minarets */}
      <g fill="#3f7f94" style={layer(0.82)}>
        <path d="M205 350v-82h190v82z" />
        <path d="M252 268c-6-52 26-60 48-84 22 24 54 32 48 84z" />
        <path d="M298 160h4v28h-4z" />
        <path d="M212 268c-3-24 10-28 20-40 10 12 23 16 20 40zM348 268c-3-24 10-28 20-40 10 12 23 16 20 40z" />
        <path d="M176 350V176h16v174zM172 196h24v7h-24zM174 176c0-14 10-14 10-28 0 14 10 14 10 28z" />
        <path d="M408 350V176h16v174zM404 196h24v7h-24zM406 176c0-14 10-14 10-28 0 14 10 14 10 28z" />
      </g>

      {/* Near buildings and the tall tower */}
      <g fill="#0b3a47" style={layer(0.42)}>
        <path d="M525 350l9-170h-4v-8h6l3-52c0-10 5-14 8-26 3 12 8 16 8 26l3 52h6v8h-4l9 170z" />
        <path d="M0 400V292h52v-22h44v40h38v26h66v-14h70v20h100v-16h64v-22h60v30h60v-20h40v-34h46v120z" />
      </g>
      <g fill="#ffc531" style={layer(0.6)}>
        <path d="M14 306h8v10h-8zM32 306h8v10h-8zM64 286h8v10h-8zM80 304h8v10h-8zM448 316h8v10h-8zM466 316h8v10h-8zM610 296h8v10h-8zM610 316h8v10h-8z" />
      </g>

      {/* The haze itself */}
      <rect width="640" height="400" fill="#dcc193" opacity={haze * 0.6} />
    </svg>
  );
}

// A window onto the city. The haze follows the real AQI.
export default function SkylineWindow() {
  const { data, failed } = useCities();
  const [chosen, setChosen] = useState("Lahore");

  if (failed) {
    return (
      <div className={styles.window}>
        <Skyline haze={0.2} />
        <p className={styles.reading}>
          Live city data is not available right now.
        </p>
      </div>
    );
  }

  const cities = data?.cities ?? [];
  const city = cities.find(({ name }) => name === chosen) ?? cities[0];

  return (
    <div className={styles.window}>
      <Skyline haze={city ? getHaze(city.aqi) : 0.2} />

      <p className={styles.reading} role="status">
        {city ? (
          <>
            <span className={styles.city}>{city.name} now</span>
            <span className={styles.aqi}>AQI {city.aqi}</span>
            <span>{city.category}</span>
          </>
        ) : (
          "Reading the air..."
        )}
      </p>

      <div className={styles.controls}>
        <div className={styles.cities} role="group" aria-label="Choose a city">
          {cities.map(({ name }) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === city.name}
              onClick={() => setChosen(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <p>
          Drawing, not a photo. A higher AQI adds more haze.
          {data?.source === "sample" && " Sample data, not live."}
        </p>
      </div>
    </div>
  );
}
