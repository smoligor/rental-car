import type { Metadata } from "next";
import Link from "next/link";
import { buttonClassName } from "@/components/Button/buttonStyles";
import Message from "@/components/Message/Message";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className="container">
      <Message
        title="Page not found"
        text="The page or the car you are looking for does not exist."
      >
        <Link href="/catalog" className={buttonClassName("primary")}>
          Back to catalog
        </Link>
      </Message>
    </main>
  );
}
