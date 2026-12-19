"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { buttonClassName } from "@/components/Button/buttonStyles";
import { createBookingRequest, getErrorMessage } from "@/lib/api";
import {
  validateBooking,
  type BookingFormErrors,
  type BookingFormValues,
} from "@/lib/validation";
import styles from "./BookingForm.module.css";

interface BookingFormProps {
  carId: string;
}

const initialValues: BookingFormValues = { name: "", email: "", comment: "" };

export default function BookingForm({ carId }: BookingFormProps) {
  const [values, setValues] = useState<BookingFormValues>(initialValues);
  const [errors, setErrors] = useState<BookingFormErrors>({});

  const { mutate, isPending } = useMutation({
    mutationFn: (payload: BookingFormValues) => {
      const comment = payload.comment.trim();
      return createBookingRequest(carId, {
        name: payload.name.trim(),
        email: payload.email.trim(),
        comment: comment || undefined,
      });
    },
    onSuccess: () => {
      toast.success("Your booking request has been sent. We will contact you soon.");
      setValues(initialValues);
      setErrors({});
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (name in errors) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateBooking(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    mutate(values);
  }

  return (
    <section className={styles.card} aria-labelledby="booking-title">
      <h2 id="booking-title" className={styles.title}>
        Book your car now
      </h2>
      <p className={styles.subtitle}>Stay connected! We are always ready to help you.</p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <input
            type="text"
            name="name"
            className={styles.input}
            placeholder="Name*"
            aria-label="Name"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "booking-name-error" : undefined}
          />
          {errors.name && (
            <p id="booking-name-error" className={styles.error}>
              {errors.name}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <input
            type="email"
            name="email"
            className={styles.input}
            placeholder="Email*"
            aria-label="Email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "booking-email-error" : undefined}
          />
          {errors.email && (
            <p id="booking-email-error" className={styles.error}>
              {errors.email}
            </p>
          )}
        </div>

        <textarea
          name="comment"
          className={`${styles.input} ${styles.textarea}`}
          placeholder="Comment"
          aria-label="Comment"
          rows={3}
          value={values.comment}
          onChange={handleChange}
        />

        <button type="submit" className={buttonClassName("primary")} disabled={isPending}>
          {isPending ? "Sending..." : "Send"}
        </button>
      </form>
    </section>
  );
}
