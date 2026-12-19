import Image from "next/image";
import Link from "next/link";
import { buttonClassName } from "@/components/Button/buttonStyles";
import { formatMileage, formatPrice } from "@/lib/format";
import type { Car } from "@/types/car";
import styles from "./CarCard.module.css";

interface CarCardProps {
  car: Car;
  priority?: boolean;
}

export default function CarCard({ car, priority = false }: CarCardProps) {
  const details = [
    car.location.city,
    car.location.country,
    car.rentalCompany,
    car.type,
    formatMileage(car.mileage),
  ];

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={car.img}
          alt={`${car.brand} ${car.model}, ${car.year}`}
          fill
          sizes="276px"
          className={styles.image}
          priority={priority}
        />
      </div>
      <div className={styles.titleRow}>
        <h2 className={styles.title}>
          {car.brand} <span className={styles.model}>{car.model}</span>, {car.year}
        </h2>
        <p className={styles.price}>{formatPrice(car.rentalPrice)}</p>
      </div>
      <ul className={styles.details}>
        {details.map((item, index) => (
          <li key={`${index}-${item}`} className={styles.detail}>
            {item}
          </li>
        ))}
      </ul>
      <Link
        href={`/catalog/${car.id}`}
        target="_blank"
        prefetch={false}
        rel="noopener noreferrer"
        className={`${buttonClassName("primary")} ${styles.button}`}
      >
        Read more
      </Link>
    </article>
  );
}
