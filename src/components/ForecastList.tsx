import { formatClock, formatTemp } from '../format';
import type { WeatherData } from '../types';
import { conditionInfo } from '../weather/codes';
import styles from './ForecastList.module.css';

export function ForecastList({ data }: { data: WeatherData }) {
  const currentHour = data.current.time.slice(0, 13);
  const start = Math.max(
    0,
    data.hourly.findIndex((h) => h.time.slice(0, 13) >= currentHour),
  );
  const hours = data.hourly.slice(start, start + 24);

  return (
    <section>
      <h2 className={styles.heading}>Today's Weather Forecast...</h2>
      <div className={styles.list}>
        {hours.map((h) => {
          const condition = conditionInfo(h.weatherCode, h.isDay);
          const Icon = condition.icon;
          return (
            <div className={styles.row} key={h.time}>
              <Icon size={26} strokeWidth={1.5} className={styles.icon} />
              <div>
                <div className={styles.time}>{formatClock(h.time)}</div>
                <div className={styles.condition}>{condition.text}</div>
              </div>
              <span className={styles.temp}>{formatTemp(h.temperature)}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}