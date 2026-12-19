"use client";

import { useId, useState, type ChangeEvent, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { FiChevronDown } from "react-icons/fi";
import { buttonClassName } from "@/components/Button/buttonStyles";
import { fetchFilters } from "@/lib/api";
import { formatNumber } from "@/lib/format";
import type { CarFilters } from "@/types/car";
import styles from "./FiltersForm.module.css";

interface FiltersFormProps {
  onSubmit: (filters: CarFilters) => void;
  onReset: () => void;
}

interface DraftFilters {
  brand: string;
  price: string;
  minMileage: string;
  maxMileage: string;
}

const emptyDraft: DraftFilters = { brand: "", price: "", minMileage: "", maxMileage: "" };
const PRICE_STEP = 10;

function buildPriceOptions(min: number, max: number): number[] {
  const options: number[] = [];
  for (let value = min; value <= max; value += PRICE_STEP) {
    options.push(value);
  }
  return options;
}

function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function toNumber(value: string): number | undefined {
  return value === "" ? undefined : Number(value);
}

export default function FiltersForm({ onSubmit, onReset }: FiltersFormProps) {
  const formId = useId();
  const [draft, setDraft] = useState<DraftFilters>(emptyDraft);
  const [mileageError, setMileageError] = useState<string | null>(null);

  const { data: options, isError: optionsFailed } = useQuery({
    queryKey: ["filters"],
    queryFn: fetchFilters,
    staleTime: Infinity,
  });

  const priceOptions = options
    ? buildPriceOptions(options.price.min, options.price.max)
    : [];

  function handleSelectChange(event: ChangeEvent<HTMLSelectElement>) {
    const { name, value } = event.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
  }

  function handleMileageChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setDraft((prev) => ({ ...prev, [name]: digitsOnly(value) }));
    setMileageError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const minMileage = toNumber(draft.minMileage);
    const maxMileage = toNumber(draft.maxMileage);

    if (minMileage !== undefined && maxMileage !== undefined && minMileage > maxMileage) {
      setMileageError("The minimum mileage cannot be greater than the maximum.");
      return;
    }

    const filters: CarFilters = {};
    if (draft.brand) filters.brand = draft.brand;
    if (draft.price) filters.price = Number(draft.price);
    if (minMileage !== undefined) filters.minMileage = minMileage;
    if (maxMileage !== undefined) filters.maxMileage = maxMileage;

    onSubmit(filters);
  }

  function handleReset() {
    setDraft(emptyDraft);
    setMileageError(null);
    onReset();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={`${formId}-brand`} className={styles.label}>
            Car brand
          </label>
          <div className={styles.selectWrapper}>
            <select
              id={`${formId}-brand`}
              name="brand"
              className={`${styles.control} ${styles.select}`}
              value={draft.brand}
              onChange={handleSelectChange}
              disabled={!options}
            >
              <option value="">Choose a brand</option>
              {options?.brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
            <FiChevronDown className={styles.chevron} aria-hidden="true" />
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-price`} className={styles.label}>
            Price / 1 hour
          </label>
          <div className={styles.selectWrapper}>
            <select
              id={`${formId}-price`}
              name="price"
              className={`${styles.control} ${styles.select}`}
              value={draft.price}
              onChange={handleSelectChange}
              disabled={!options}
            >
              <option value="">Choose a price</option>
              {priceOptions.map((price) => (
                <option key={price} value={price}>
                  To ${price}
                </option>
              ))}
            </select>
            <FiChevronDown className={styles.chevron} aria-hidden="true" />
          </div>
        </div>

        <fieldset className={styles.field}>
          <legend className={styles.label}>Car mileage / km</legend>
          <div className={styles.mileage}>
            <input
              type="text"
              inputMode="numeric"
              name="minMileage"
              className={`${styles.control} ${styles.mileageFrom}`}
              placeholder="From"
              aria-label="Minimum mileage in kilometres"
              value={draft.minMileage ? formatNumber(Number(draft.minMileage)) : ""}
              onChange={handleMileageChange}
              aria-invalid={mileageError ? true : undefined}
            />
            <input
              type="text"
              inputMode="numeric"
              name="maxMileage"
              className={`${styles.control} ${styles.mileageTo}`}
              placeholder="To"
              aria-label="Maximum mileage in kilometres"
              value={draft.maxMileage ? formatNumber(Number(draft.maxMileage)) : ""}
              onChange={handleMileageChange}
              aria-invalid={mileageError ? true : undefined}
            />
          </div>
        </fieldset>

        <div className={styles.actions}>
          <button type="submit" className={buttonClassName("primary")}>
            Search
          </button>
          <button type="button" className={styles.clear} onClick={handleReset}>
            Clear filters
          </button>
        </div>
      </div>

      {mileageError && (
        <p className={styles.error} role="alert">
          {mileageError}
        </p>
      )}
      {optionsFailed && (
        <p className={styles.error} role="alert">
          Could not load the brand and price lists. Mileage search is still available.
        </p>
      )}
    </form>
  );
}
