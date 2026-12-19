import type { ReactNode } from "react";
import styles from "./Message.module.css";

interface MessageProps {
  title: string;
  text?: string;
  tone?: "neutral" | "error";
  children?: ReactNode;
}

export default function Message({
  title,
  text,
  tone = "neutral",
  children,
}: MessageProps) {
  return (
    <div
      className={tone === "error" ? `${styles.box} ${styles.error}` : styles.box}
      role={tone === "error" ? "alert" : "status"}
    >
      <h2 className={styles.title}>{title}</h2>
      {text && <p className={styles.text}>{text}</p>}
      {children}
    </div>
  );
}
