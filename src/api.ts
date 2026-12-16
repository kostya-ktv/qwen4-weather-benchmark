import type { City, Settings, WeatherData } from './types';

export async function searchCities(query: string): Promise<City[]> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Geocoding failed: ${res.status}`);
  const json = await res.json();
  const results = json.results ?? [];
  return results.map((r: Record<string, unknown>) => ({
    id: `${r.id}`,
    name: String(r.name),
    country: r.admin1 ? String(r.admin1) : r.country ? String(r.country) : undefined,
    latitude: Number(r.latitude),
    longitude: Number(r.longitude),
  }));
}

function unitParams(settings: Settings): string {
  const params: string[] = [];
  if (settings.tempUnit === 'fahrenheit') params.push('temperature_unit=fahrenheit');
  if (settings.windUnit === 'ms') params.push('wind_speed_unit=ms');
  if (settings.windUnit === 'mph') params.push('wind_speed_unit=mph');
  return params.length ? '&' + params.join('&') : '';
}

export async function fetchWeather(city: City, settings: Settings): Promise<WeatherData> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}` +
    `&current=temperature_2m,relative_humidity_2m,cloud_cover,wind_speed_10m,weather_code,is_day` +
    `&hourly=temperature_2m,weather_code,is_day` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
    `&timezone=auto&forecast_days=7${unitParams(settings)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Weather request failed: ${res.status}`);
  const json = await res.json();

  const hourlyTimes: string[] = json.hourly?.time ?? [];
  const nowIndex = Math.max(
    0,
    hourlyTimes.findIndex((t: string) => t >= json.current?.time),
  );

  const hourly = hourlyTimes.slice(nowIndex, nowIndex + 24).map((time: string, i: number) => ({
    time,
    temperature: json.hourly.temperature_2m[nowIndex + i],
    weatherCode: json.hourly.weather_code[nowIndex + i],
    isDay: json.hourly.is_day[nowIndex + i] === 1,
  }));

  const daily = (json.daily?.time ?? []).map((date: string, i: number) => ({
    date,
    weatherCode: json.daily.weather_code[i],
    tempMax: json.daily.temperature_2m_max[i],
    tempMin: json.daily.temperature_2m_min[i],
  }));

  return {
    current: {
      temperature: json.current.temperature_2m,
      humidity: json.current.relative_humidity_2m,
      cloudCover: json.current.cloud_cover,
      windSpeed: json.current.wind_speed_10m,
      weatherCode: json.current.weather_code,
      isDay: json.current.is_day === 1,
      time: json.current.time,
    },
    hourly,
    daily,
  };
}

export const DEFAULT_CITY: City = {
  id: 'london',
  name: 'London',
  country: 'United Kingdom',
  latitude: 51.5074,
  longitude: -0.1278,
};