import styles from './ComponentTitle.module.scss';

export interface ComponentTitleProps {
  title: string;
  subtitle: string;
}

export function ComponentTitle({ title, subtitle }: ComponentTitleProps) {
  return (
    <div className={styles.componentTitle}>
      <h2 className={`en-xl ${styles.title}`}>{title}</h2>
      <h3 className={`zh-xl ${styles.subtitle}`}>{subtitle}</h3>
    </div>
  );
}