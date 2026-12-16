import { X } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { TopBar } from '../components/TopBar';
import type { City, Screen } from '../types';
import styles from './Cities.module.css';

interface Props {
  cities: City[];
  selectedId: string | null;
  onSelectCity: (city: City) => void;
  onRemoveCity: (id: string) => void;
  onNavigate: (screen: Screen) => void;
}

export function Cities({ cities, selectedId, onSelectCity, onRemoveCity, onNavigate }: Props) {
  return (
    <div className={styles.wrap}>
      <TopBar screen="cities" onNavigate={onNavigate} />
      <div className={styles.panel}>
        <h2 className={styles.heading}>Search by name to add a city</h2>
        <SearchBar onPick={onSelectCity} />
        <h2 className={styles.heading}>Saved cities</h2>
        {cities.length === 0 ? <div className={styles.empty}>No cities yet. Search above to add one.</div> : null}
        {cities.map((city) => (
          <div className={styles.row} key={city.id}>
            <button
              type="button"
              className={city.id === selectedId ? `${styles.select} ${styles.selected}` : styles.select}
              onClick={() => onSelectCity(city)}
            >
              {city.name}
              {city.country ? `, ${city.country}` : ''}
            </button>
            <button type="button" className={styles.remove} aria-label={`Remove ${city.name}`} onClick={() => onRemoveCity(city.id)}>
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}