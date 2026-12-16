import { useEffect, useState } from 'react';
import { Thermometer, Droplet, Wind, Cloud } from 'lucide-react';
import { fetchWeather } from '../api';
import { useStore } from '../store';
import { conditionLabel, backgroundKey } from '../weatherCodes';
import {
  iconForCode,
  formatTemp,
  formatCurrentTime,
  hourLabel,
} from '../icons';
import SearchBox from '../components/SearchBox';
import type { WeatherData } from '../types';
import styles from './Home.module.css';

const windUnitLabel: Record<string, string> = {
  kmh: 'km/h',
  ms: 'm/s',
  mph: 'mph',
};

export default function HomeScreen() {
  const { selectedCity, settings, selectCity, addCity } = useStore();
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    if (!selectedCity) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchWeather(selectedCity, settings)
      .then((d) => {
        if (!cancelled) {
          setData(d);
          setLoading(false);
        }
      })
      .catch((e: Error) => {
        if (!cancelled) {
          setError(e.message);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [selectedCity, settings, retryKey]);

  const bg = data
    ? backgroundKey(data.current.weatherCode, data.current.isDay)
    : 'overcast';

  return (
    <div className={styles.screen} data-bg={bg}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <section className={styles.currentSection}>
          {!selectedCity && (
            <p className={styles.muted}>No city selected. Add one on the Cities screen.</p>
          )}
          {loading && selectedCity && <p className={styles.muted}>Loading…</p>}
          {error && (
            <div className={styles.errorBlock}>
              <p>{error}</p>
              <button className={styles.retryBtn} onClick={() => setRetryKey((k) => k + 1)}>
                Retry
              </button>
            </div>
          )}
          {data && !loading && (
            <div className={styles.currentRow}>
              <span className={styles.bigTemp}>{formatTemp(data.current.temperature)}</span>
              <div className={styles.cityBlock}>
                <h1 className={styles.city}>{selectedCity.name}</h1>
                <p className={styles.dateTime}>{formatCurrentTime(data.current.time)}</p>
              </div>
              {(() => {
                const Icon = iconForCode(data.current.weatherCode, data.current.isDay);
                return <Icon size={56} strokeWidth={1.5} className={styles.currentIcon} />;
              })()}
            </div>
          )}
        </section>

        <aside className={styles.panel}>
          <SearchBox
            onSelect={(city) => (city.id === selectedCity.id ? selectCity(city.id) : addCity(city))}
          />

          <h2 className={styles.panelHeading}>Weather Details...</h2>

          {data && !loading && (
            <>
              <p className={styles.condition}>
                {conditionLabel(data.current.weatherCode).toUpperCase()}
              </p>
              <ul className={styles.rows}>
                <li>
                  <span className={styles.rowLabel}>Temp max</span>
                  <span className={styles.rowValue}>
                    {formatTemp(data.daily[0]?.tempMax ?? data.current.temperature)}
                  </span>
                  <Thermometer size={20} strokeWidth={1.5} className={styles.iconMax} />
                </li>
                <li>
                  <span className={styles.rowLabel}>Temp min</span>
                  <span className={styles.rowValue}>
                    {formatTemp(data.daily[0]?.tempMin ?? data.current.temperature)}
                  </span>
                  <Thermometer size={20} strokeWidth={1.5} className={styles.iconMin} />
                </li>
                <li>
                  <span className={styles.rowLabel}>Humidity</span>
                  <span className={styles.rowValue}>{data.current.humidity}%</span>
                  <Droplet size={20} strokeWidth={1.5} />
                </li>
                <li>
                  <span className={styles.rowLabel}>Cloudy</span>
                  <span className={styles.rowValue}>{data.current.cloudCover}%</span>
                  <Cloud size={20} strokeWidth={1.5} />
                </li>
                <li>
                  <span className={styles.rowLabel}>Wind</span>
                  <span className={styles.rowValue}>
                    {Math.round(data.current.windSpeed)}
                    {windUnitLabel[settings.windUnit]}
                  </span>
                  <Wind size={20} strokeWidth={1.5} />
                </li>
              </ul>
            </>
          )}

          <div className={styles.divider} />

          <h2 className={styles.panelHeading}>Today's Weather Forecast...</h2>
          {data && !loading && (
            <ul className={styles.forecastList}>
              {data.hourly.map((h) => {
                const Icon = iconForCode(h.weatherCode, h.isDay);
                return (
                  <li key={h.time} className={styles.forecastRow}>
                    <Icon size={32} strokeWidth={1.5} />
                    <div className={styles.forecastText}>
                      <span className={styles.forecastTime}>{hourLabel(h.time)}</span>
                      <span className={styles.forecastCondition}>
                        {conditionLabel(h.weatherCode)}
                      </span>
                    </div>
                    <span className={styles.forecastTemp}>{formatTemp(h.temperature)}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
}