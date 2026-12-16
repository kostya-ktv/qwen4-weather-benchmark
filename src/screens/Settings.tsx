import { TopBar } from '../components/TopBar';
import type { Screen, Settings, TempUnit, WindUnit } from '../types';
import styles from './Settings.module.css';

interface Props {
  settings: Settings;
  onChange: (settings: Settings) => void;
  onNavigate: (screen: Screen) => void;
}

const TEMP_UNITS: Array<{ id: TempUnit; label: string }> = [
  { id: 'celsius', label: '°C' },
  { id: 'fahrenheit', label: '°F' },
];

const WIND_UNITS: Array<{ id: WindUnit; label: string }> = [
  { id: 'kmh', label: 'km/h' },
  { id: 'ms', label: 'm/s' },
  { id: 'mph', label: 'mph' },
];

export function Settings({ settings, onChange, onNavigate }: Props) {
  return (
    <div className={styles.wrap}>
      <TopBar screen="settings" onNavigate={onNavigate} />
      <div className={styles.panel}>
        <section>
          <h2 className={styles.heading}>Temperature</h2>
          <div className={styles.options}>
            {TEMP_UNITS.map((unit) => (
              <button
                key={unit.id}
                type="button"
                className={settings.tempUnit === unit.id ? `${styles.option} ${styles.active}` : styles.option}
                onClick={() => onChange({ ...settings, tempUnit: unit.id })}
              >
                {unit.label}
              </button>
            ))}
          </div>
        </section>
        <section>
          <h2 className={styles.heading}>Wind speed</h2>
          <div className={styles.options}>
            {WIND_UNITS.map((unit) => (
              <button
                key={unit.id}
                type="button"
                className={settings.windUnit === unit.id ? `${styles.option} ${styles.active}` : styles.option}
                onClick={() => onChange({ ...settings, windUnit: unit.id })}
              >
                {unit.label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}