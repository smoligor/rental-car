import Image from "next/image";
import type { IconType } from "react-icons";
import { FaCarSide, FaGasPump } from "react-icons/fa";
import { FiCalendar, FiCheckCircle, FiMapPin, FiSettings } from "react-icons/fi";
import { MdOutlineSpeed } from "react-icons/md";
import BookingForm from "@/components/BookingForm/BookingForm";
import { formatMileage, formatPrice } from "@/lib/format";
import type { Car } from "@/types/car";
import styles from "./CarDetails.module.css";

interface CarDetailsProps {
  car: Car;
}

interface ListItem {
  icon: IconType;
  text: string;
}

export default function CarDetails({ car }: CarDetailsProps) {
  const title = `${car.brand} ${car.model}, ${car.year}`;

  const conditions: ListItem[] = car.rentalConditions.map((text) => ({
    icon: FiCheckCircle,
    text,
  }));

  const specifications: ListItem[] = [
    { icon: FiCalendar, text: `Year: ${car.year}` },
    { icon: FaCarSide, text: `Type: ${car.type}` },
    { icon: FaGasPump, text: `Fuel Consumption: ${car.fuelConsumption}` },
    { icon: FiSettings, text: `Engine: ${car.engine}` },
    { icon: MdOutlineSpeed, text: `Mileage: ${formatMileage(car.mileage)}` },
  ];

  const features: ListItem[] = car.features.map((text) => ({
    icon: FiCheckCircle,
    text,
  }));

  return (
    <div className={`container ${styles.layout}`}>
      <div className={styles.left}>
        <div className={styles.imageWrapper}>
          <Image
            src={car.img}
            alt={title}
            fill
            sizes="640px"
            className={styles.image}
            priority
          />
        </div>
        <BookingForm carId={car.id} />
      </div>

      <article className={styles.info}>
        <header className={styles.header}>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.article}>Article: {car.stockNumber}</p>
          </div>
          <p className={styles.location}>
            <FiMapPin aria-hidden="true" />
            {car.location.city}, {car.location.country}
          </p>
          <p className={styles.price}>{formatPrice(car.rentalPrice)}</p>
          <p className={styles.description}>{car.description}</p>
        </header>

        <InfoSection title="Rental Conditions:" items={conditions} />
        <InfoSection title="Car Specifications:" items={specifications} />
        <InfoSection title="Features" items={features} />
      </article>
    </div>
  );
}

function InfoSection({ title, items }: { title: string; items: ListItem[] }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <ul className={styles.list}>
        {items.map(({ icon: Icon, text }, index) => (
          <li key={`${index}-${text}`} className={styles.listItem}>
            <Icon className={styles.listIcon} aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>
    </section>
  );
}
