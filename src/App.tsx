import { useEffect, useState } from 'react';
import { useWeather } from './hooks/useWeather';
import { Cities } from './screens/Cities';
import { Forecast } from './screens/Forecast';
import { Home } from './screens/Home';
import { Settings as SettingsScreen } from './screens/Settings';
import { KEYS, load, save } from './storage';
import type { City, Screen, Settings } from './types';
import { backgroundFor } from './weather/backgrounds';
import styles from './App.module.css';

const DEFAULT_CITY: City = {
  id: '2643743',
  name: 'London',
  country: 'United Kingdom',
  latitude: 51.5074,
  longitude: -0.1278,
};

const DEFAULT_SETTINGS: Settings = { tempUnit: 'celsius', windUnit: 'kmh' };

export default function App() {
  const [cities, setCities] = useState<City[]>(() => load(KEYS.cities, [DEFAULT_CITY]));
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    load(KEYS.selectedCity, DEFAULT_CITY.id),
  );
  const [settings, setSettings] = useState<Settings>(() => load(KEYS.settings, DEFAULT_SETTINGS));
  const [screen, setScreen] = useState<Screen>('home');

  useEffect(() => save(KEYS.cities, cities), [cities]);
  useEffect(() => save(KEYS.selectedCity, selectedId), [selectedId]);
  useEffect(() => save(KEYS.settings, settings), [settings]);

  const selectedCity = cities.find((c) => c.id === selectedId) ?? cities[0] ?? null;
  const weather = useWeather(selectedCity, settings);

  const selectCity = (city: City) => {
    setCities((prev) => (prev.some((c) => c.id === city.id) ? prev : [...prev, city]));
    setSelectedId(city.id);
  };

  const removeCity = (id: string) => {
    const next = cities.filter((c) => c.id !== id);
    setCities(next);
    if (id === selectedId) setSelectedId(next[0]?.id ?? null);
  };

  const bg = weather.data
    ? backgroundFor(weather.data.current.weatherCode, weather.data.current.isDay)
    : 'clear-day.jpg';

  return (
    <div className={styles.app}>
      <img className={styles.bg} src={`/backgrounds/${bg}`} alt="" />
      <div className={styles.overlay} />
      {screen === 'home' ? (
        <Home
          cityName={selectedCity?.name ?? ''}
          weather={weather}
          settings={settings}
          onSelectCity={selectCity}
          onNavigate={setScreen}
        />
      ) : null}
      {screen === 'forecast' ? (
        <Forecast city={selectedCity} settings={settings} onNavigate={setScreen} />
      ) : null}
      {screen === 'cities' ? (
        <Cities
          cities={cities}
          selectedId={selectedCity?.id ?? null}
          onSelectCity={selectCity}
          onRemoveCity={removeCity}
          onNavigate={setScreen}
        />
      ) : null}
      {screen === 'settings' ? (
        <SettingsScreen settings={settings} onChange={setSettings} onNavigate={setScreen} />
      ) : null}
    </div>
  );
}