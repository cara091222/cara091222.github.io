import styles from './ComponentDesc.module.scss';

export interface ComponentDescProps {
  left: string;
  right: string;
  className?: string;
}

export function ComponentDesc({ left, right, className }: ComponentDescProps) {
  return (
    <div className={`${styles.componentDesc} ${className ?? ''}`}>
      <p className={`en-sm ${styles.descLeft}`}>{left}</p>
      <p className={`en-sm ${styles.descRight}`}>{right}</p>
    </div>
  );
}