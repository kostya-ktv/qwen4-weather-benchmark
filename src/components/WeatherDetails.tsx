import { Cloud, Droplet, Thermometer, Wind } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { formatTemp, formatWind } from '../format';
import type { WeatherData, WindUnit } from '../types';
import { conditionInfo } from '../weather/codes';
import styles from './WeatherDetails.module.css';

interface Row {
  label: string;
  value: string;
  icon: LucideIcon;
  color?: string;
}

export function WeatherDetails({ data, windUnit }: { data: WeatherData; windUnit: WindUnit }) {
  const today = data.daily[0];
  const condition = conditionInfo(data.current.weatherCode, data.current.isDay);
  const rows: Row[] = [
    { label: 'Temp max', value: formatTemp(today.tempMax), icon: Thermometer, color: '#E8A0A0' },
    { label: 'Temp min', value: formatTemp(today.tempMin), icon: Thermometer, color: '#8AA6E8' },
    { label: 'Humidity', value: `${Math.round(data.current.humidity)}%`, icon: Droplet },
    { label: 'Cloudy', value: `${Math.round(data.current.cloudCover)}%`, icon: Cloud },
    { label: 'Wind', value: formatWind(data.current.windSpeed, windUnit), icon: Wind },
  ];

  return (
    <section>
      <h2 className={styles.heading}>Weather Details...</h2>
      <p className={styles.condition}>{condition.text}</p>
      <div className={styles.rows}>
        {rows.map((row) => (
          <div className={styles.row} key={row.label}>
            <span className={styles.label}>{row.label}</span>
            <span className={styles.value}>{row.value}</span>
            <row.icon size={22} strokeWidth={1.5} className={styles.icon} style={row.color ? { color: row.color } : undefined} />
          </div>
        ))}
      </div>
      <hr className={styles.divider} />
    </section>
  );
}