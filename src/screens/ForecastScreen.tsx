import { useEffect, useState } from 'react';
import { fetchWeather } from '../api';
import { useStore } from '../store';
import { conditionLabel } from '../weatherCodes';
import { iconForCode, formatTemp, dayName } from '../icons';
import type { WeatherData } from '../types';
import styles from './ListScreen.module.css';

export default function ForecastScreen() {
  const { selectedCity, settings } = useStore();
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    if (!selectedCity) return;
    let cancelled = false;
    setError(null);
    fetchWeather(selectedCity, settings)
      .then((d) => !cancelled && setData(d))
      .catch((e: Error) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [selectedCity, settings, retryKey]);

  return (
    <div className={styles.screen}>
      <h1 className={styles.title}>
        7-Day Forecast{selectedCity ? ` — ${selectedCity.name}` : ''}
      </h1>
      {error && (
        <div className={styles.errorBlock}>
          <p>{error}</p>
          <button className={styles.retryBtn} onClick={() => setRetryKey((k) => k + 1)}>
            Retry
          </button>
        </div>
      )}
      {!data && !error && <p className={styles.muted}>Loading…</p>}
      {data && (
        <ul className={styles.list}>
          {data.daily.map((d) => {
            const Icon = iconForCode(d.weatherCode, true);
            return (
              <li key={d.date} className={styles.row}>
                <span className={styles.day}>{dayName(d.date)}</span>
                <Icon size={28} strokeWidth={1.5} />
                <span className={styles.condition}>{conditionLabel(d.weatherCode)}</span>
                <span className={styles.max}>{formatTemp(d.tempMax)}</span>
                <span className={styles.min}>{formatTemp(d.tempMin)}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}