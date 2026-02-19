import React from "react";
import { DailyData } from "../types/weather";
import "./DailyForecast.css";

interface DailyForecastProps {
  daily: DailyData[];
}

const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

const DailyForecast: React.FC<DailyForecastProps> = ({ daily }) => {
  return (
    <div
      className="daily-forecast glass-card fade-up"
      style={{ animationDelay: "0.4s" }}
    >
      <h3 className="daily-title">תחזית שבועית</h3>
      <div className="daily-list">
        {daily.slice(0, 7).map((day, i) => {
          const date = new Date(day.date);
          const dayName =
            i === 0 ? "היום" : i === 1 ? "מחר" : DAYS[date.getDay()];
          return (
            <div
              key={day.date}
              className={`daily-item ${i === 0 ? "today" : ""}`}
            >
              <span className="daily-day">{dayName}</span>
              <span className="daily-icon">{day.icon}</span>
              <span className="daily-desc">{day.description}</span>
              <div className="daily-temps">
                <span className="temp-max">{Math.round(day.maxTemp)}°</span>
                <span className="temp-divider">/</span>
                <span className="temp-min">{Math.round(day.minTemp)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailyForecast;
