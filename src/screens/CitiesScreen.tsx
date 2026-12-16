import { useState } from 'react';
import { X, Check } from 'lucide-react';
import { useStore } from '../store';
import SearchBox from '../components/SearchBox';
import styles from './ListScreen.module.css';

export default function CitiesScreen() {
  const { cities, selectedCityId, selectCity, addCity, removeCity } = useStore();
  const [results, setResults] = useState<{ id: string; name: string; country?: string; latitude: number; longitude: number }[]>([]);

  return (
    <div className={styles.screen}>
      <h1 className={styles.title}>Cities</h1>
      <SearchBox
        onResults={setResults}
        onSelect={(c) => addCity({ ...c, id: `geo-${c.id}` })}
        placeholder="Search Location..."
      />
      {results.length > 0 && (
        <>
          <h2 className={styles.subtitle}>Search results</h2>
          <ul className={styles.list}>
            {results.map((c) => (
              <li key={c.id} className={styles.row}>
                <span className={styles.day}>
                  {c.name}
                  {c.country ? `, ${c.country}` : ''}
                </span>
                <button
                  className={styles.actionBtn}
                  onClick={() => addCity({ ...c, id: `geo-${c.id}` })}
                >
                  <Check size={20} strokeWidth={1.5} /> Add
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <h2 className={styles.subtitle}>My cities</h2>
      {cities.length === 0 ? (
        <p className={styles.muted}>No cities yet. Search above and add one.</p>
      ) : (
        <ul className={styles.list}>
          {cities.map((c) => (
            <li key={c.id} className={styles.row}>
              <button
                className={styles.cityBtn}
                onClick={() => selectCity(c.id)}
              >
                {c.name}
                {c.country ? `, ${c.country}` : ''}
                {c.id === selectedCityId && <Check size={16} strokeWidth={1.5} className={styles.selectedMark} />}
              </button>
              <button
                className={styles.actionBtn}
                aria-label={`Remove ${c.name}`}
                onClick={() => removeCity(c.id)}
              >
                <X size={20} strokeWidth={1.5} /> Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}