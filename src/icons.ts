import {
  Search,
  Zap,
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  Snowflake,
  CloudLightning,
  Thermometer,
  Droplet,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import { backgroundKey } from './weatherCodes';

export { Search, Zap, Thermometer, Droplet, Wind };

const byCode: Record<string, LucideIcon> = {
  clear: Sun,
  'clear-night': Moon,
  'partly-cloudy': CloudSun,
  overcast: Cloud,
  fog: CloudFog,
  rain: CloudRain,
  drizzle: CloudDrizzle,
  snow: Snowflake,
  thunderstorm: CloudLightning,
};

/** Icon component for an Open-Meteo weather code (day/night aware). */
export function iconForCode(code: number, isDay: boolean): LucideIcon {
  const base = byCode[conditionBackground(code)];
  if (base === Sun) return isDay ? Sun : Moon;
  if (base === CloudSun) return isDay ? CloudSun : CloudMoon;
  return base ?? Cloud;
}

function conditionBackground(code: number): string {
  return backgroundKey(code, true);
}

export function formatTemp(value: number): string {
  return `${Math.round(value)}°`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** "06:09 - Monday, 9 Sep '23" from an ISO-ish local time string like 2023-09-09T06:09. */
export function formatCurrentTime(time: string): string {
  const [datePart, timePart] = time.split('T');
  const [y, m, d] = datePart.split('-').map(Number);
  const hhmm = (timePart ?? '').slice(0, 5);
  const day = DAYS[new Date(y, m - 1, d).getDay()];
  return `${hhmm} - ${day}, ${d} ${MONTHS[m - 1]} '${String(y).slice(2)}`;
}

export function dayName(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return DAYS[new Date(y, m - 1, d).getDay()];
}

export function hourLabel(time: string): string {
  return time.split('T')[1]?.slice(0, 5) ?? '';
}