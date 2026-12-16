import { formatDayName, formatTemp } from '../format';
import { Feedback } from '../components/Feedback';
import { TopBar } from '../components/TopBar';
import { useWeather } from '../hooks/useWeather';
import type { City, Screen, Settings } from '../types';
import { conditionInfo } from '../weather/codes';
import styles from './Forecast.module.css';

interface Props {
  city: City | null;
  settings: Settings;
  onNavigate: (screen: Screen) => void;
}

export function Forecast({ city, settings, onNavigate }: Props) {
  const weather = useWeather(city, settings);

  return (
    <div className={styles.wrap}>
      <TopBar screen="forecast" onNavigate={onNavigate} />
      <div className={styles.panel}>
        <h2 className={styles.heading}>7-Day Forecast{city ? ` — ${city.name}` : ''}</h2>
        {weather.status === 'loading' ? <Feedback kind="loading" /> : null}
        {weather.status === 'error' ? <Feedback kind="error" onRetry={weather.retry} /> : null}
        {weather.status === 'ready' && weather.data
          ? weather.data.daily.map((d) => {
              const condition = conditionInfo(d.weatherCode, true);
              const Icon = condition.icon;
              return (
                <div className={styles.row} key={d.date}>
                  <span className={styles.day}>{formatDayName(d.date)}</span>
                  <Icon size={24} strokeWidth={1.5} />
                  <span className={styles.condition}>{condition.text}</span>
                  <span className={styles.temps}>
                    <span style={{ color: '#E8A0A0' }}>{formatTemp(d.tempMax)}</span>
                    {' / '}
                    <span style={{ color: '#8AA6E8' }}>{formatTemp(d.tempMin)}</span>
                  </span>
                </div>
              );
            })
          : null}
      </div>
    </div>
  );
}