import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import type { City } from '../types';
import { searchCities } from '../api';
import styles from './SearchBox.module.css';

interface Props {
  /** Called when the user picks a result. If omitted, results are only listed (parent shows them). */
  onSelect?: (city: City) => void;
  onResults?: (cities: City[]) => void;
  placeholder?: string;
}

export default function SearchBox({ onSelect, onResults, placeholder = 'Search Location...' }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      setError(null);
      setLoading(false);
      onResults?.([]);
      return;
    }
    setLoading(true);
    timer.current = setTimeout(async () => {
      try {
        const found = await searchCities(q);
        setResults(found);
        setError(null);
        onResults?.(found);
      } catch {
        setResults([]);
        setError('Search failed. Try again.');
        onResults?.([]);
      } finally {
        setLoading(false);
      }
    }, 350);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <div className={styles.wrap}>
      <div className={styles.inputRow}>
        <input
          className={styles.input}
          value={query}
          placeholder={placeholder}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
        />
        <button
          className={styles.iconBtn}
          aria-label="Search"
          onClick={() => setOpen(true)}
        >
          <Search size={22} strokeWidth={1.5} />
        </button>
      </div>
      {open && query.trim().length >= 2 && (
        <ul className={styles.dropdown}>
          {loading && <li className={styles.empty}>Searching…</li>}
          {!loading && error && <li className={styles.empty}>{error}</li>}
          {!loading && !error && results.length === 0 && (
            <li className={styles.empty}>No results found</li>
          )}
          {!loading &&
            results.map((city) => (
              <li key={city.id}>
                <button
                  className={styles.result}
                  onMouseDown={() => {
                    onSelect?.(city);
                    setQuery('');
                    setResults([]);
                    setOpen(false);
                  }}
                >
                  <span>
                    {city.name}
                    {city.country ? `, ${city.country}` : ''}
                  </span>
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}

