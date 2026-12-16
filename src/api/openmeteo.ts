import type { City, Settings, WeatherData } from '../types';

const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export async function searchCities(query: string): Promise<City[]> {
  const url = `${GEOCODE_URL}?name=${encodeURIComponent(query)}&count=5`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Geocoding failed: ${res.status}`);
  const json = (await res.json()) as {
    results?: Array<{
      id: number;
      name: string;
      country?: string;
      admin1?: string;
      latitude: number;
      longitude: number;
    }>;
  };
  return (json.results ?? []).map((r) => ({
    id: String(r.id),
    name: r.name,
    country: r.country,
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}

export async function fetchWeather(city: City, settings: Settings): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current:
      'temperature_2m,relative_humidity_2m,cloud_cover,wind_speed_10m,weather_code,is_day',
    hourly: 'temperature_2m,weather_code,is_day',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: '7',
    temperature_unit: settings.tempUnit === 'fahrenheit' ? 'fahrenheit' : 'celsius',
    wind_speed_unit: settings.windUnit,
  });
  const res = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!res.ok) throw new Error(`Weather request failed: ${res.status}`);
  const json = (await res.json()) as {
    current: {
      time: string;
      temperature_2m: number;
      relative_humidity_2m: number;
      cloud_cover: number;
      wind_speed_10m: number;
      weather_code: number;
      is_day: number;
    };
    hourly: { time: string[]; temperature_2m: number[]; weather_code: number[]; is_day: number[] };
    daily: { time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[] };
  };

  return {
    current: {
      time: json.current.time,
      temperature: json.current.temperature_2m,
      humidity: json.current.relative_humidity_2m,
      cloudCover: json.current.cloud_cover,
      windSpeed: json.current.wind_speed_10m,
      weatherCode: json.current.weather_code,
      isDay: json.current.is_day === 1,
    },
    hourly: json.hourly.time.map((time, i) => ({
      time,
      temperature: json.hourly.temperature_2m[i],
      weatherCode: json.hourly.weather_code[i],
      isDay: json.hourly.is_day[i] === 1,
    })),
    daily: json.daily.time.map((date, i) => ({
      date,
      weatherCode: json.daily.weather_code[i],
      tempMax: json.daily.temperature_2m_max[i],
      tempMin: json.daily.temperature_2m_min[i],
    })),
  };
}