"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { buttonClassName } from "@/components/Button/buttonStyles";
import Message from "@/components/Message/Message";
import { CARS_PER_PAGE, fetchCars, getErrorMessage } from "@/lib/api";
import type { CarFilters } from "@/types/car";
import CarCard from "./CarCard";
import CarCardSkeleton from "./CarCardSkeleton";
import FiltersForm from "./FiltersForm";
import styles from "./CatalogView.module.css";

export default function CatalogView() {
  const [filters, setFilters] = useState<CarFilters>({});

  const {
    data,
    error,
    isPending,
    isError,
    isFetchNextPageError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["cars", filters],
    queryFn: ({ pageParam }) => fetchCars(filters, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });

  const cars = data?.pages.flatMap((page) => page.cars) ?? [];

  function handleReset() {
    setFilters({});
  }

  return (
    <div className={`container ${styles.wrapper}`}>
      <FiltersForm onSubmit={setFilters} onReset={handleReset} />

      {isPending && (
        <ul className={styles.grid} aria-busy="true" aria-label="Loading cars">
          {Array.from({ length: CARS_PER_PAGE }, (_, index) => (
            <li key={index}>
              <CarCardSkeleton />
            </li>
          ))}
        </ul>
      )}

      {isError && !data && (
        <Message
          title="Could not load the catalog"
          text={getErrorMessage(error)}
          tone="error"
        >
          <button
            type="button"
            className={buttonClassName("primary")}
            onClick={() => refetch()}
          >
            Try again
          </button>
        </Message>
      )}

      {data && cars.length === 0 && (
        <Message
          title="No cars found"
          text="Nothing matches the selected filters. Try changing them or clear the filters."
        />
      )}

      {cars.length > 0 && (
        <>
          <ul className={styles.grid}>
            {cars.map((car, index) => (
              <li key={car.id}>
                <CarCard car={car} priority={index < 4} />
              </li>
            ))}
          </ul>

          <div className={styles.more}>
            {isFetchNextPageError && (
              <p className={styles.error} role="alert">
                {getErrorMessage(error)}
              </p>
            )}
            {hasNextPage && (
              <button
                type="button"
                className={buttonClassName("outline")}
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
              >
                {isFetchingNextPage ? "Loading..." : "Load more"}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
