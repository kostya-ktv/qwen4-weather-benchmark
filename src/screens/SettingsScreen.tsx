import { useStore } from '../store';
import type { TempUnit, WindUnit } from '../types';
import styles from './ListScreen.module.css';

export default function SettingsScreen() {
  const { settings, setTempUnit, setWindUnit } = useStore();

  return (
    <div className={styles.screen}>
      <h1 className={styles.title}>Settings</h1>

      <h2 className={styles.subtitle}>Temperature</h2>
      <div className={styles.optionRow}>
        {(['celsius', 'fahrenheit'] as TempUnit[]).map((u) => (
          <label key={u} className={styles.option}>
            <input
              type="radio"
              name="tempUnit"
              checked={settings.tempUnit === u}
              onChange={() => setTempUnit(u)}
            />
            {u === 'celsius' ? '°C' : '°F'}
          </label>
        ))}
      </div>

      <h2 className={styles.subtitle}>Wind speed</h2>
      <div className={styles.optionRow}>
        {(
          [
            ['kmh', 'km/h'],
            ['ms', 'm/s'],
            ['mph', 'mph'],
          ] as [WindUnit, string][]
        ).map(([u, label]) => (
          <label key={u} className={styles.option}>
            <input
              type="radio"
              name="windUnit"
              checked={settings.windUnit === u}
              onChange={() => setWindUnit(u)}
            />
            {label}
          </label>
        ))}
      </div>
    </div>
  );
}