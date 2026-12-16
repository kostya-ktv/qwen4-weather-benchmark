import { CurrentWeather } from '../components/CurrentWeather';
import { Feedback } from '../components/Feedback';
import { ForecastList } from '../components/ForecastList';
import { SearchBar } from '../components/SearchBar';
import { TopBar } from '../components/TopBar';
import { WeatherDetails } from '../components/WeatherDetails';
import { useMediaQuery } from '../hooks/useMediaQuery';
import type { useWeather } from '../hooks/useWeather';
import type { City, Screen } from '../types';
import styles from './Home.module.css';

interface Props {
  cityName: string;
  weather: ReturnType<typeof useWeather>;
  settings: { windUnit: import('../types').WindUnit };
  onSelectCity: (city: City) => void;
  onNavigate: (screen: Screen) => void;
}

export function Home({ cityName, weather, settings, onSelectCity, onNavigate }: Props) {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const search = <SearchBar onPick={onSelectCity} />;

  return (
    <div className={styles.home}>
      <div className={styles.barArea}>
        <TopBar screen="home" onNavigate={onNavigate} extra={isDesktop ? undefined : search} />
      </div>
      <section className={styles.current}>
        <CurrentWeather cityName={cityName} data={weather.data} />
      </section>
      <aside className={styles.panel}>
        {isDesktop ? <div className={styles.searchSlot}>{search}</div> : null}
        {weather.status === 'idle' ? (
          <div className={styles.empty}>No city selected. Add one in Cities.</div>
        ) : null}
        {weather.status === 'loading' ? <Feedback kind="loading" /> : null}
        {weather.status === 'error' ? <Feedback kind="error" onRetry={weather.retry} /> : null}
        {weather.status === 'ready' && weather.data ? (
          <>
            <WeatherDetails data={weather.data} windUnit={settings.windUnit} />
            <ForecastList data={weather.data} />
          </>
        ) : null}
      </aside>
    </div>
  );
}