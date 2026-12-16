import { Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { searchCities } from '../api/openmeteo';
import type { City } from '../types';
import styles from './SearchBar.module.css';

interface Props {
  onPick: (city: City) => void;
  placeholder?: string;
}

type Status = 'idle' | 'loading' | 'error' | 'done';

export function SearchBar({ onPick, placeholder = 'Search Location...' }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [open, setOpen] = useState(false);
  const skipFirst = useRef(true);

  useEffect(() => {
    if (skipFirst.current) {
      skipFirst.current = false;
      return;
    }
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      setStatus('idle');
      setOpen(false);
      return;
    }
    setStatus('loading');
    const timer = window.setTimeout(() => {
      searchCities(q)
        .then((cities) => {
          setResults(cities);
          setStatus('done');
          setOpen(true);
        })
        .catch(() => {
          setResults([]);
          setStatus('error');
          setOpen(true);
        });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [query]);

  const pick = (city: City) => {
    onPick(city);
    setQuery('');
    setResults([]);
    setStatus('idle');
    setOpen(false);
  };

  const showDropdown = open && status !== 'idle';

  return (
    <div className={styles.wrap}>
      <div className={styles.field}>
        <input
          className={styles.input}
          type="text"
          value={query}
          placeholder={placeholder}
          onChange={(e) => setQuery(e.target.value)}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          aria-label="Search location"
        />
        <button type="button" className={styles.icon} aria-label="Search" onClick={() => setOpen(true)}>
          <Search size={22} strokeWidth={1.5} />
        </button>
      </div>
      {showDropdown ? (
        <ul className={styles.results}>
          {status === 'error' ? <li className={styles.empty}>Search failed. Try again.</li> : null}
          {status === 'done' && results.length === 0 ? (
            <li className={styles.empty}>No results</li>
          ) : null}
          {results.map((city) => (
            <li key={city.id}>
              <button type="button" onMouseDown={() => pick(city)}>
                {city.name}
                {city.country ? `, ${city.country}` : ''}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}