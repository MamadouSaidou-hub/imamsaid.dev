"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  WeatherSun,
  WeatherPartlyCloudy,
  WeatherFog,
  WeatherRain,
  WeatherSnow,
  WeatherStorm,
} from "@/components/icons/UIIcons";

interface LoginScreenProps {
  onUnlock: () => void;
}

interface WeatherState {
  temp: number | null;
  code: number | null;
  loading: boolean;
}

// Open-Meteo weather code → icon component (no API key needed).
function WeatherGlyph({ code }: { code: number | null }) {
  if (code == null) return <WeatherSun />;
  if (code === 0) return <WeatherSun />;
  if (code <= 3) return <WeatherPartlyCloudy />;
  if (code <= 48) return <WeatherFog />;
  if (code <= 67) return <WeatherRain />;
  if (code <= 77) return <WeatherSnow />;
  if (code <= 82) return <WeatherRain />;
  if (code <= 86) return <WeatherSnow />;
  return <WeatherStorm />;
}

export default function LoginScreen({ onUnlock }: LoginScreenProps) {
  const [now, setNow] = useState(new Date());
  const [weather, setWeather] = useState<WeatherState>({
    temp: null,
    code: null,
    loading: true,
  });
  const [typed, setTyped] = useState("");
  const [shaking, setShaking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Clock tick.
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);

  // Live Dakar weather (Open-Meteo, keyless).
  useEffect(() => {
    const controller = new AbortController();
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=14.6928&longitude=-17.4467&current=temperature_2m,weather_code",
      { signal: controller.signal }
    )
      .then((r) => r.json())
      .then((data) => {
        setWeather({
          temp: Math.round(data?.current?.temperature_2m ?? 0),
          code: data?.current?.weather_code ?? 0,
          loading: false,
        });
      })
      .catch(() => setWeather({ temp: null, code: null, loading: false }));
    return () => controller.abort();
  }, []);

  // Autofocus the password field so Enter works right away.
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const unlock = () => {
    // Any text or empty — just unlock with a subtle shake if nothing typed.
    if (!typed) {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      setTimeout(onUnlock, 250);
      return;
    }
    onUnlock();
  };

  const timeStr = now.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const dateStr = now.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <motion.div
      className="login-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5 }}
    >
      <div className="login-wallpaper" />

      {/* Top info: clock + weather */}
      <div className="login-top">
        <div className="login-date">{dateStr}</div>
        <div className="login-time">{timeStr}</div>
        <div className="login-weather">
          <span className="login-weather-icon">
            <WeatherGlyph code={weather.code} />
          </span>
          <span className="login-weather-temp">
            {weather.loading
              ? "···"
              : weather.temp != null
                ? `${weather.temp}°`
                : "—"}
          </span>
          <span className="login-weather-city">Dakar</span>
        </div>
      </div>

      {/* Avatar + name + password */}
      <motion.div
        className="login-user"
        animate={shaking ? { x: [0, -8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
        transition={{ duration: 0.45 }}
      >
        <button
          type="button"
          className="login-avatar"
          onClick={unlock}
          aria-label="Déverrouiller"
        >
          <Image
            src="/photo.png"
            alt="Imam-Said"
            width={128}
            height={128}
            priority
          />
        </button>
        <div className="login-name">Imam-Said</div>

        <form
          className="login-password-row"
          onSubmit={(e) => {
            e.preventDefault();
            unlock();
          }}
        >
          <input
            ref={inputRef}
            type="password"
            className="login-password"
            placeholder="Entrez un mot de passe"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            maxLength={32}
            autoComplete="off"
          />
          <button
            type="submit"
            className="login-enter"
            aria-label="Entrer"
            title="Entrée"
          >
            →
          </button>
        </form>

        <div className="login-hint">
          Astuce : appuyez sur <kbd>Entrée</kbd> pour déverrouiller
        </div>
      </motion.div>

      {/* Bottom bar */}
      <div className="login-bottom">
        <span className="login-bottom-item">Éteindre</span>
        <span className="login-bottom-item">Redémarrer</span>
        <span className="login-bottom-item">Veille</span>
      </div>
    </motion.div>
  );
}
