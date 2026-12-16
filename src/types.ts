export interface City {
  id: string;
  name: string;
  country?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export type TempUnit = 'celsius' | 'fahrenheit';
export type WindUnit = 'kmh' | 'ms' | 'mph';

export interface Settings {
  tempUnit: TempUnit;
  windUnit: WindUnit;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  humidity: number;
  cloudCover: number;
  windSpeed: number;
  weatherCode: number;
  isDay: boolean;
}

export interface HourlyPoint {
  time: string;
  temperature: number;
  weatherCode: number;
  isDay: boolean;
}

export interface DailyPoint {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyPoint[];
  daily: DailyPoint[];
}

export type Screen = 'home' | 'forecast' | 'cities' | 'settings';