import type { Metadata } from "next";
import Link from "next/link";
import { FaCarSide } from "react-icons/fa";
import { buttonClassName } from "@/components/Button/buttonStyles";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Find your perfect rental car",
  description:
    "Reliable and budget-friendly car rentals for any journey. Choose a car from our catalog and send a booking request in a minute.",
};

export default function HomePage() {
  return (
    <main className={styles.hero}>
      <FaCarSide className={styles.decor} aria-hidden="true" />
      <div className={styles.content}>
        <h1 className={styles.title}>Find your perfect rental car</h1>
        <p className={styles.subtitle}>
          Reliable and budget-friendly rentals for any journey
        </p>
        <Link href="/catalog" className={buttonClassName("primary")}>
          View Catalog
        </Link>
      </div>
    </main>
  );
}
