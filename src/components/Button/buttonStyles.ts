import styles from "./Button.module.css";

type ButtonVariant = "primary" | "outline";

export function buttonClassName(variant: ButtonVariant = "primary"): string {
  return `${styles.button} ${styles[variant]}`;
}
