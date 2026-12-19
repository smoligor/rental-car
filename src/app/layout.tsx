import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RentalCar",
  description: "Car rental service",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
