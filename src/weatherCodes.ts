/** Single source of truth mapping Open-Meteo weather_code -> label + background. */
export interface ConditionInfo {
  label: string;
  background: string;
}

function map(code: number): ConditionInfo {
  if (code === 0) return { label: 'Clear sky', background: 'clear' };
  if (code === 1) return { label: 'Mainly clear', background: 'clear' };
  if (code === 2) return { label: 'Partly cloudy', background: 'partly-cloudy' };
  if (code === 3) return { label: 'Overcast', background: 'overcast' };
  if (code === 45 || code === 48) return { label: 'Fog', background: 'fog' };
  if (code >= 51 && code <= 57) return { label: 'Drizzle', background: 'rain' };
  if (code >= 61 && code <= 67) return { label: 'Rain', background: 'rain' };
  if (code >= 71 && code <= 77) return { label: 'Snow', background: 'snow' };
  if (code >= 80 && code <= 82) return { label: 'Rain showers', background: 'rain' };
  if (code === 85 || code === 86) return { label: 'Snow showers', background: 'snow' };
  if (code >= 95) return { label: 'Thunderstorm', background: 'thunderstorm' };
  return { label: 'Unknown', background: 'overcast' };
}

export function conditionLabel(code: number): string {
  return map(code).label;
}

export function backgroundKey(code: number, isDay: boolean): string {
  const base = map(code).background;
  if (base === 'clear') return isDay ? 'clear-day' : 'clear-night';
  return base;
}