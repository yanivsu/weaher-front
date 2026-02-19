import axios from 'axios';
import { WeatherResponse } from '../types/weather';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const fetchWeather = async (
  city: string = 'Haifa',
  token: string | null = null
): Promise<WeatherResponse> => {
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const response = await axios.get<WeatherResponse>(`${API_BASE}/weather/summary`, {
    params: { city },
    headers,
  });
  return response.data;
};
