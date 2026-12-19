import Link from "next/link";
import NavLinks from "./NavLinks";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label="RentalCar - home page">
          Rental<span className={styles.logoAccent}>Car</span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
