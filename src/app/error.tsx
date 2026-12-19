"use client";

import { buttonClassName } from "@/components/Button/buttonStyles";
import Message from "@/components/Message/Message";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="container">
      <Message
        title="Something went wrong"
        text="We could not load this page. Please try again."
        tone="error"
      >
        <button type="button" className={buttonClassName("primary")} onClick={reset}>
          Try again
        </button>
      </Message>
    </main>
  );
}
