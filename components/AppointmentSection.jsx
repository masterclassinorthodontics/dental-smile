"use client";

import React, { useState } from "react";

const ENDPOINT_URL =
  process.env.NEXT_PUBLIC_APPOINTMENT_API_URL || "/api/book-appointment.php";

const INITIAL_FORM = {
  name: "",
  phone: "",
  message: "",
};

export default function AppointmentSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: null, text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type) {
      setStatus({ type: null, text: "" });
    }
  }

  function validateForm() {
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, "");

    if (!trimmedName) {
      return "Name cannot be empty.";
    }
    if (!trimmedPhone) {
      return "Phone number cannot be empty.";
    }
    if (/[a-zA-Z]/.test(trimmedPhone)) {
      return "Phone number cannot contain letters.";
    }
    if (digitsOnly.length < 6) {
      return "Please enter a valid phone number.";
    }
    if (!formData.message.trim()) {
      return "Message cannot be empty.";
    }
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: "error", text: validationError });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, text: "" });

    try {
      const response = await fetch(ENDPOINT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
          source: "homepage-appointment-form",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || "Could not submit your request. Please try again."
        );
      }

      setStatus({
        type: "success",
        text:
          data.message ||
          "Thank you! Your appointment request has been received.",
      });
      setFormData(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Network error while submitting. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="book-appointment"
      className="w-full bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <h2 className="text-center text-2xl font-light leading-snug tracking-tight text-gray-800 sm:text-3xl md:text-[36px] md:leading-[1.3]">
          Your Smile Deserves Expert Attention &ndash; Book an Appointment Today!
        </h2>

        <form onSubmit={handleSubmit} noValidate className="mt-10">
          {/* Name & Phone Row */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name*"
              required
              autoComplete="name"
              className="h-14 w-full rounded-[6px] border border-gray-300 bg-white px-4 text-[15px] text-gray-800 placeholder:text-gray-500 focus:border-[#29ABE2] focus:outline-none"
            />

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone No.*"
              required
              autoComplete="tel"
              className="h-14 w-full rounded-[6px] border border-gray-300 bg-white px-4 text-[15px] text-gray-800 placeholder:text-gray-500 focus:border-[#29ABE2] focus:outline-none"
            />
          </div>

          {/* Message Box */}
          <div className="mt-5">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message*"
              required
              rows={5}
              className="w-full resize-y rounded-[6px] border border-gray-300 bg-white p-4 text-[15px] text-gray-800 placeholder:text-gray-500 focus:border-[#29ABE2] focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <div className="mt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-[4px] bg-[#29ABE2] px-7 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Book Now"}
            </button>
          </div>

          {/* Feedback Message */}
          {status.type && (
            <p
              role="status"
              className={`mt-4 text-sm font-medium ${
                status.type === "success" ? "text-emerald-700" : "text-red-600"
              }`}
            >
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
