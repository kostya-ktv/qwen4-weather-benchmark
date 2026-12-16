import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { City, Settings, WindUnit, TempUnit } from './types';
import { DEFAULT_CITY } from './api';

const STORAGE_KEY = 'ww-app-state';

interface PersistedState {
  cities: City[];
  selectedCityId: string;
  settings: Settings;
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (parsed.cities?.length && parsed.settings) return parsed;
    }
  } catch {
    // corrupted storage -> fall back to defaults
  }
  return {
    cities: [DEFAULT_CITY],
    selectedCityId: DEFAULT_CITY.id,
    settings: { tempUnit: 'celsius', windUnit: 'kmh' },
  };
}

interface AppStore extends PersistedState {
  selectedCity: City;
  selectCity: (id: string) => void;
  addCity: (city: City) => void;
  removeCity: (id: string) => void;
  setTempUnit: (unit: TempUnit) => void;
  setWindUnit: (unit: WindUnit) => void;
}

const StoreContext = createContext<AppStore | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const selectedCity =
    state.cities.find((c) => c.id === state.selectedCityId) ?? state.cities[0];

  const store: AppStore = {
    ...state,
    selectedCity,
    selectCity: (id) => setState((s) => ({ ...s, selectedCityId: id })),
    addCity: (city) =>
      setState((s) =>
        s.cities.some((c) => c.id === city.id)
          ? s
          : { ...s, cities: [...s.cities, city], selectedCityId: city.id },
      ),
    removeCity: (id) =>
      setState((s) => {
        const cities = s.cities.filter((c) => c.id !== id);
        const selectedCityId =
          s.selectedCityId === id ? (cities[0]?.id ?? '') : s.selectedCityId;
        return { ...s, cities, selectedCityId };
      }),
    setTempUnit: (tempUnit) =>
      setState((s) => ({ ...s, settings: { ...s.settings, tempUnit } })),
    setWindUnit: (windUnit) =>
      setState((s) => ({ ...s, settings: { ...s.settings, windUnit } })),
  };

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore(): AppStore {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}