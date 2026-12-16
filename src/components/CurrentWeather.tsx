import { formatFull, formatTemp } from '../format';
import type { WeatherData } from '../types';
import { conditionInfo } from '../weather/codes';
import styles from './CurrentWeather.module.css';

interface Props {
  cityName: string;
  data: WeatherData | null;
}

export function CurrentWeather({ cityName, data }: Props) {
  const condition = data ? conditionInfo(data.current.weatherCode, data.current.isDay) : null;
  const Icon = condition?.icon;

  return (
    <div className={styles.block}>
      <div className={styles.temp}>{data ? formatTemp(data.current.temperature) : '—°'}</div>
      <div>
        <div className={styles.cityRow}>
          <h1 className={styles.city}>{cityName}</h1>
          {Icon ? <Icon size={48} strokeWidth={1.5} className={styles.icon} /> : null}
        </div>
        <div className={styles.meta}>{data ? formatFull(data.current.time) : 'Loading...'}</div>
      </div>
    </div>
  );
}