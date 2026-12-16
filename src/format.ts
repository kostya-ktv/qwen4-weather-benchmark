import type { WindUnit } from './types';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function parts(localIso: string) {
  // Open-Meteo with timezone=auto returns local wall time without offset;
  // parse the components manually so nothing is shifted by the browser timezone.
  const [date, time = '00:00'] = localIso.split('T');
  const [y, m, d] = date.split('-').map(Number);
  const [hh, mm] = time.split(':').map(Number);
  return { y, m, d, hh, mm };
}

export function formatClock(localIso: string): string {
  const { hh, mm } = parts(localIso);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function formatFull(localIso: string): string {
  const { y, m, d, hh, mm } = parts(localIso);
  const weekday = WEEKDAYS[new Date(y, m - 1, d).getDay()];
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')} - ${weekday}, ${d} ${MONTHS[m - 1]} '${String(y).slice(2)}`;
}

export function formatDayName(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return WEEKDAYS[new Date(y, m - 1, d).getDay()];
}

export function formatTemp(value: number): string {
  return `${Math.round(value)}°`;
}

export function formatWind(value: number, unit: WindUnit): string {
  const label = unit === 'kmh' ? 'km/h' : unit === 'ms' ? 'm/s' : 'mph';
  const rounded = Math.round(value * 10) / 10;
  return `${rounded} ${label}`;
}