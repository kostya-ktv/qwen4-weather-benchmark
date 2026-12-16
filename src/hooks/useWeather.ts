import { useCallback, useEffect, useState } from 'react';
import { fetchWeather } from '../api/openmeteo';
import type { City, Settings, WeatherData } from '../types';

type Status = 'idle' | 'loading' | 'error' | 'ready';

export function useWeather(city: City | null, settings: Settings) {
  const [status, setStatus] = useState<Status>(city ? 'loading' : 'idle');
  const [data, setData] = useState<WeatherData | null>(null);
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  useEffect(() => {
    if (!city) {
      setStatus('idle');
      setData(null);
      return;
    }
    let cancelled = false;
    setStatus('loading');
    fetchWeather(city, settings)
      .then((d) => {
        if (!cancelled) {
          setData(d);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setData(null);
          setStatus('error');
        }
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city?.id, city?.latitude, city?.longitude, settings.tempUnit, settings.windUnit, attempt]);

  return { status, data, retry };
}