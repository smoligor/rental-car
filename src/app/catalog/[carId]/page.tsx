import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import CarDetails from "@/components/CarDetails/CarDetails";
import { fetchCar, isNotFoundError } from "@/lib/api";
import type { Car } from "@/types/car";

const loadCar = cache(async (id: string): Promise<Car | null> => {
  try {
    return await fetchCar(id);
  } catch (error) {
    if (isNotFoundError(error)) {
      return null;
    }
    throw error;
  }
});

export async function generateMetadata({
  params,
}: PageProps<"/catalog/[carId]">): Promise<Metadata> {
  const { carId } = await params;

  try {
    const car = await loadCar(carId);
    if (!car) {
      return { title: "Car not found", description: "This car does not exist." };
    }
    return {
      title: `${car.brand} ${car.model}, ${car.year}`,
      description: car.description,
    };
  } catch {
    return {
      title: "Car details",
      description: "Details of the selected rental car and a booking form.",
    };
  }
}

export default async function CarPage({ params }: PageProps<"/catalog/[carId]">) {
  const { carId } = await params;
  const car = await loadCar(carId);

  if (!car) {
    notFound();
  }

  return (
    <main>
      <CarDetails car={car} />
    </main>
  );
}
