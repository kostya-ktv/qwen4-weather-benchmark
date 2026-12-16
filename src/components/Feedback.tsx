import styles from './Feedback.module.css';

interface Props {
  kind: 'loading' | 'error';
  onRetry?: () => void;
}

export function Feedback({ kind, onRetry }: Props) {
  if (kind === 'loading') {
    return <div className={styles.wrap}>Loading...</div>;
  }
  return (
    <div className={styles.wrap}>
      <div>Could not load the weather. Check the connection.</div>
      {onRetry ? (
        <button type="button" className={styles.retry} onClick={onRetry}>
          Retry
        </button>
      ) : null}
    </div>
  );
}