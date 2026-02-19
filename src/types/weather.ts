export interface Location {
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface CurrentWeatherData {
  temperature: number;
  windSpeed: number;
  windDirection: number;
  weatherCode: number;
  icon: string;
  description: string;
  isDay: boolean;
}

export interface HourlyData {
  time: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  precipitationProbability: number;
  icon: string;
  description: string;
}

export interface DailyData {
  date: string;
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
  precipitationSum: number;
  maxWindSpeed: number;
  sunrise: string;
  sunset: string;
  icon: string;
  description: string;
}

export interface AiSummary {
  today: string;
  tomorrow: string;
  clothing: string;
}

export interface WeatherResponse {
  location: Location;
  current: CurrentWeatherData;
  hourly: HourlyData[];
  daily: DailyData[];
  aiSummary?: AiSummary;
}

export interface User {
  id: string;
  email: string;
  name: string;
  picture: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  loginWithGoogle: () => void;
  handleCallback: (token: string) => void;
  logout: () => void;
  getToken: () => string | null;
}
