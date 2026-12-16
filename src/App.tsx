import { useState } from 'react';
import { Zap } from 'lucide-react';
import { StoreProvider } from './store';
import HomeScreen from './screens/HomeScreen';
import ForecastScreen from './screens/ForecastScreen';
import CitiesScreen from './screens/CitiesScreen';
import SettingsScreen from './screens/SettingsScreen';
import styles from './App.module.css';

type Screen = 'home' | 'forecast' | 'cities' | 'settings';

const NAV: { id: Screen; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'forecast', label: 'Forecast' },
  { id: 'cities', label: 'Cities' },
  { id: 'settings', label: 'Settings' },
];

function Shell() {
  const [screen, setScreen] = useState<Screen>('home');

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <button className={styles.logo} onClick={() => setScreen('home')} aria-label="WW home">
          WW
          <Zap size={28} strokeWidth={1.5} className={styles.bolt} fill="#E8C260" />
        </button>
        <nav className={styles.nav}>
          {NAV.map((item) => (
            <button
              key={item.id}
              className={item.id === screen ? styles.navActive : styles.navLink}
              onClick={() => setScreen(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>
      <main className={styles.main}>
        {screen === 'home' && <HomeScreen />}
        {screen === 'forecast' && <ForecastScreen />}
        {screen === 'cities' && <CitiesScreen />}
        {screen === 'settings' && <SettingsScreen />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}