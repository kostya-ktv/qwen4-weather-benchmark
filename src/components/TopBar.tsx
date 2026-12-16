import { Zap } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Screen } from '../types';
import styles from './TopBar.module.css';

const ITEMS: Array<{ id: Screen; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'forecast', label: 'Forecast' },
  { id: 'cities', label: 'Cities' },
  { id: 'settings', label: 'Settings' },
];

interface Props {
  screen: Screen;
  onNavigate: (screen: Screen) => void;
  extra?: ReactNode;
}

export function TopBar({ screen, onNavigate, extra }: Props) {
  return (
    <header className={styles.bar}>
      <span className={styles.logo}>
        WW
        <Zap size={26} className={styles.bolt} fill="#E8C260" stroke="#E8C260" strokeWidth={1} />
      </span>
      <nav className={styles.menu}>
        {ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === screen ? styles.active : undefined}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      {extra ? <div className={styles.extra}>{extra}</div> : null}
    </header>
  );
}