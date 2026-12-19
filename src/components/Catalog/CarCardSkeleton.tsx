import styles from "./CarCardSkeleton.module.css";

export default function CarCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={`${styles.block} ${styles.image}`} />
      <div className={`${styles.block} ${styles.line}`} />
      <div className={`${styles.block} ${styles.details}`} />
      <div className={`${styles.block} ${styles.button}`} />
    </div>
  );
}
