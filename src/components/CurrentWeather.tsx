import React from "react";
import { WeatherResponse } from "../types/weather";
import "./CurrentWeather.css";

interface CurrentWeatherProps {
  weather: WeatherResponse;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({ weather }) => {
  const { location, current, daily } = weather;
  const today = daily[0];

  const now = new Date();
  const timeStr = now.toLocaleTimeString("he-IL", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const dateStr = now.toLocaleDateString("he-IL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="current-weather glass-card fade-up">
      <div className="cw-location">
        <span className="cw-city">{location.name}</span>
        <span className="cw-country">{location.country}</span>
      </div>

      <div className="cw-main">
        <div className="cw-icon float-icon">{current.icon}</div>
        <div className="cw-temp-group">
          <span className="cw-temp">{Math.round(current.temperature)}°</span>
          <span className="cw-desc">{current.description}</span>
          <span className="cw-range">
            ↑{Math.round(today.maxTemp)}° &nbsp; ↓{Math.round(today.minTemp)}°
          </span>
        </div>
      </div>

      <div className="cw-meta">
        <div className="cw-meta-item">
          <span className="meta-label">עדכון</span>
          <span className="meta-value">{timeStr}</span>
        </div>
        <div className="cw-meta-item">
          <span className="meta-label">תאריך</span>
          <span className="meta-value">{dateStr}</span>
        </div>
        <div className="cw-meta-item">
          <span className="meta-label">רוח</span>
          <span className="meta-value">
            {Math.round(current.windSpeed)} קמ"ש
          </span>
        </div>
        <div className="cw-meta-item">
          <span className="meta-label">שקיעה</span>
          <span className="meta-value">
            {today.sunset?.slice(11, 16) ?? "--:--"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
