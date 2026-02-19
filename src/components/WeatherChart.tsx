import React, { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  TooltipProps,
} from "recharts";
import { HourlyData } from "../types/weather";
import "./WeatherChart.css";

interface WeatherChartProps {
  hourly: HourlyData[];
}

type ChartKey = "temp" | "humidity" | "wind" | "rain";

interface ChartConfig {
  label: string;
  keys: string[];
  colors: string[];
}

interface ChartDataPoint {
  time: string;
  טמפרטורה: number;
  מורגשת: number;
  לחות: number;
  רוח: number;
  גשמים: number;
}

const CHART_CONFIG: Record<ChartKey, ChartConfig> = {
  temp: {
    label: "🌡️ טמפרטורה",
    keys: ["טמפרטורה", "מורגשת"],
    colors: ["#4fa3e3", "#00d4aa"],
  },
  humidity: { label: "💧 לחות", keys: ["לחות"], colors: ["#4fa3e3"] },
  wind: { label: "💨 רוח", keys: ["רוח"], colors: ["#00d4aa"] },
  rain: { label: "🌧️ גשמים", keys: ["גשמים"], colors: ["#7b8ef7"] },
};

const UNIT_MAP: Record<string, string> = {
  טמפרטורה: "°C",
  מורגשת: "°C",
  לחות: "%",
  רוח: ' קמ"ש',
  גשמים: "%",
};

function CustomTooltip({
  active,
  payload,
  label,
}: TooltipProps<number, string>): JSX.Element | null {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip glass-card">
      <p className="tooltip-label">{label}</p>
      {payload.map((entry) => (
        <p
          key={entry.name}
          style={{ color: entry.color }}
          className="tooltip-value"
        >
          {entry.name}: {entry.value}
          {UNIT_MAP[entry.name ?? ""] ?? ""}
        </p>
      ))}
    </div>
  );
}

const WeatherChart: React.FC<WeatherChartProps> = ({ hourly }) => {
  const [activeChart, setActiveChart] = useState<ChartKey>("temp");

  const formattedData: ChartDataPoint[] = hourly.map((h) => ({
    time: new Date(h.time).toLocaleTimeString("he-IL", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    טמפרטורה: Math.round(h.temperature),
    מורגשת: Math.round(h.feelsLike),
    לחות: h.humidity,
    רוח: Math.round(h.windSpeed),
    גשמים: h.precipitationProbability,
  }));

  const current = CHART_CONFIG[activeChart];

  return (
    <div
      className="weather-chart glass-card fade-up"
      style={{ animationDelay: "0.2s" }}
    >
      <div className="chart-header">
        <h3 className="chart-title">תחזית 24 שעות</h3>
        <div className="chart-tabs">
          {(Object.entries(CHART_CONFIG) as [ChartKey, ChartConfig][]).map(
            ([key, val]) => (
              <button
                key={key}
                className={`chart-tab ${activeChart === key ? "active" : ""}`}
                onClick={() => setActiveChart(key)}
                type="button"
              >
                {val.label}
              </button>
            ),
          )}
        </div>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height={240}>
          {activeChart === "rain" ? (
            <BarChart
              data={formattedData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
              />
              <XAxis
                dataKey="time"
                tick={{ fill: "rgba(240,244,255,0.4)", fontSize: 11 }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "rgba(240,244,255,0.4)", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="גשמים" fill="#7b8ef7" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <AreaChart
              data={formattedData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                {current.keys.map((key, i) => (
                  <linearGradient
                    key={key}
                    id={`grad${i}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor={current.colors[i]}
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor={current.colors[i]}
                      stopOpacity={0}
                    />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
              />
              <XAxis
                dataKey="time"
                tick={{ fill: "rgba(240,244,255,0.4)", fontSize: 11 }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "rgba(240,244,255,0.4)", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              {current.keys.length > 1 && (
                <Legend
                  wrapperStyle={{
                    color: "rgba(240,244,255,0.6)",
                    fontSize: 12,
                  }}
                />
              )}
              {current.keys.map((key, i) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={current.colors[i]}
                  strokeWidth={2}
                  fill={`url(#grad${i})`}
                  dot={false}
                  activeDot={{ r: 4, fill: current.colors[i] }}
                />
              ))}
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeatherChart;
