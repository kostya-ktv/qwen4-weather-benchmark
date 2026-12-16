// Maps Open-Meteo weather_code + is_day to a background photo in public/backgrounds/.
export function backgroundFor(code: number, isDay: boolean): string {
  if (code === 0) return isDay ? 'clear-day.jpg' : 'clear-night.jpg';
  if (code === 1) return isDay ? 'partly-cloudy.jpg' : 'clear-night.jpg';
  if (code === 2) return 'partly-cloudy.jpg';
  if (code === 3) return 'overcast.jpg';
  if (code === 45 || code === 48) return 'fog.jpg';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain.jpg';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow.jpg';
  if (code >= 95 && code <= 99) return 'thunderstorm.jpg';
  return 'overcast.jpg';
}