import React, { useState, useEffect, useCallback } from "react";
import { AxiosError } from "axios";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import CurrentWeather from "../components/CurrentWeather";
import WeatherChart from "../components/WeatherChart";
import AiSummary from "../components/AiSummary";
import DailyForecast from "../components/DailyForecast";
import { fetchWeather } from "../services/weatherApi";
import { useAuth } from "../hooks/useAuth";
import { WeatherResponse } from "../types/weather";
import "./WeatherPage.css";

export default function WeatherPage(): JSX.Element {
  const { getToken } = useAuth();
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadWeather = useCallback(
    async (cityName: string) => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchWeather(cityName, getToken());
        setWeather(data);
      } catch (err) {
        const axiosErr = err as AxiosError<{ message: string }>;
        setError(
          axiosErr.response?.data?.message ??
            "לא ניתן למצוא את העיר. נסה שנית.",
        );
      } finally {
        setLoading(false);
      }
    },
    [getToken],
  );

  useEffect(() => {
    loadWeather("Haifa");
  }, [loadWeather]);

  return (
    <div className="weather-page">
      <Header />

      <main className="weather-main">
        <section className="search-section">
          <SearchBar onSearch={loadWeather} loading={loading} />
        </section>

        {error && (
          <div className="error-banner glass-card fade-up">
            <span>⚠️</span> {error}
          </div>
        )}

        {loading && !weather && (
          <div className="loading-state">
            <div className="spinner" />
            <p className="loading-text">טוען מזג אוויר...</p>
          </div>
        )}

        {weather && !loading && (
          <div className="weather-grid">
            <div className="col-main">
              <CurrentWeather weather={weather} />
              {weather.aiSummary && <AiSummary aiSummary={weather.aiSummary} />}
              {weather.hourly.length > 0 && (
                <WeatherChart hourly={weather.hourly} />
              )}
            </div>

            <div className="col-side">
              {weather.daily.length > 0 && (
                <DailyForecast daily={weather.daily} />
              )}
            </div>
          </div>
        )}

        {weather && loading && (
          <div className="refresh-overlay">
            <div className="spinner" />
          </div>
        )}
      </main>

      <footer className="weather-footer">
        <span>
          נתונים:{" "}
          <a
            href="https://open-meteo.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open-Meteo
          </a>
        </span>
        <span>·</span>
        <span>AI: OpenRouter</span>
        <span>·</span>
        <span>NestJS + React 18 + TypeScript</span>
      </footer>
    </div>
  );
}
