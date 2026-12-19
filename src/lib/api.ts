import axios, { isAxiosError } from "axios";
import type {
  BookingPayload,
  Car,
  CarFilters,
  CarsResponse,
  FiltersResponse,
} from "@/types/car";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://car-rental-api.goit.study";

export const CARS_PER_PAGE = 12;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

export async function fetchCars(
  filters: CarFilters,
  page: number,
): Promise<CarsResponse> {
  const { data } = await api.get<CarsResponse>("/cars", {
    params: { ...filters, page, perPage: CARS_PER_PAGE },
  });
  return data;
}

export async function fetchFilters(): Promise<FiltersResponse> {
  const { data } = await api.get<FiltersResponse>("/cars/filters");
  return data;
}

export async function fetchCar(id: string): Promise<Car> {
  const { data } = await api.get<Car>(`/cars/${encodeURIComponent(id)}`);
  return data;
}

export async function createBookingRequest(
  carId: string,
  payload: BookingPayload,
): Promise<void> {
  await api.post(`/cars/${encodeURIComponent(carId)}/booking-requests`, payload);
}

export function isNotFoundError(error: unknown): boolean {
  return isAxiosError(error) && error.response?.status === 404;
}

export function getErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string }>(error)) {
    if (!error.response) {
      return "Unable to reach the server. Please check your connection and try again.";
    }
    return error.response.data?.message ?? "The server could not process the request.";
  }
  return error instanceof Error ? error.message : "Something went wrong.";
}
