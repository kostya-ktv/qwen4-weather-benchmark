import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSun,
  Moon,
  Snowflake,
  Sun,
  type LucideIcon,
} from 'lucide-react';

export interface ConditionInfo {
  text: string;
  icon: LucideIcon;
}

interface CodeEntry {
  text: string;
  day: LucideIcon;
  night: LucideIcon;
}

// Single mapping module: condition text and icon both come from here.
const CODES: Record<number, CodeEntry> = {
  0: { text: 'Clear sky', day: Sun, night: Moon },
  1: { text: 'Mainly clear', day: CloudSun, night: CloudMoon },
  2: { text: 'Partly cloudy', day: CloudSun, night: CloudMoon },
  3: { text: 'Overcast', day: Cloud, night: Cloud },
  45: { text: 'Fog', day: CloudFog, night: CloudFog },
  48: { text: 'Depositing rime fog', day: CloudFog, night: CloudFog },
  51: { text: 'Light drizzle', day: CloudDrizzle, night: CloudDrizzle },
  53: { text: 'Moderate drizzle', day: CloudDrizzle, night: CloudDrizzle },
  55: { text: 'Dense drizzle', day: CloudDrizzle, night: CloudDrizzle },
  56: { text: 'Light freezing drizzle', day: CloudDrizzle, night: CloudDrizzle },
  57: { text: 'Dense freezing drizzle', day: CloudDrizzle, night: CloudDrizzle },
  61: { text: 'Slight rain', day: CloudRain, night: CloudRain },
  63: { text: 'Moderate rain', day: CloudRain, night: CloudRain },
  65: { text: 'Heavy rain', day: CloudRain, night: CloudRain },
  66: { text: 'Light freezing rain', day: CloudRain, night: CloudRain },
  67: { text: 'Heavy freezing rain', day: CloudRain, night: CloudRain },
  71: { text: 'Slight snow fall', day: Snowflake, night: Snowflake },
  73: { text: 'Moderate snow fall', day: Snowflake, night: Snowflake },
  75: { text: 'Heavy snow fall', day: Snowflake, night: Snowflake },
  77: { text: 'Snow grains', day: Snowflake, night: Snowflake },
  80: { text: 'Slight rain showers', day: CloudRain, night: CloudRain },
  81: { text: 'Moderate rain showers', day: CloudRain, night: CloudRain },
  82: { text: 'Violent rain showers', day: CloudRain, night: CloudRain },
  85: { text: 'Slight snow showers', day: Snowflake, night: Snowflake },
  86: { text: 'Heavy snow showers', day: Snowflake, night: Snowflake },
  95: { text: 'Thunderstorm', day: CloudLightning, night: CloudLightning },
  96: { text: 'Thunderstorm with slight hail', day: CloudLightning, night: CloudLightning },
  99: { text: 'Thunderstorm with heavy hail', day: CloudLightning, night: CloudLightning },
};

export function conditionInfo(code: number, isDay: boolean): ConditionInfo {
  const entry = CODES[code] ?? { text: 'Unknown', day: Cloud, night: Cloud };
  return { text: entry.text, icon: isDay ? entry.day : entry.night };
}