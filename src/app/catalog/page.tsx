import type { Metadata } from "next";
import CatalogView from "@/components/Catalog/CatalogView";

export const metadata: Metadata = {
  title: "Catalog",
  description:
    "Browse the RentalCar catalog and filter cars by brand, hourly price and mileage. Pick a car and book it online.",
};

export default function CatalogPage() {
  return (
    <main>
      <h1 className="visually-hidden">Car catalog</h1>
      <CatalogView />
    </main>
  );
}
