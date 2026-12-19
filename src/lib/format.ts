export function formatNumber(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function formatMileage(value: number): string {
  return `${formatNumber(value)} km`;
}

export function formatPrice(price: string | number): string {
  return `$${price}`;
}
