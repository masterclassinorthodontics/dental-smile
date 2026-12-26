"use client";

import React, { useState } from "react";

const ENDPOINT_URL =
  process.env.NEXT_PUBLIC_APPOINTMENT_API_URL || "/api/book-appointment.php";

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export default function BookDentalImplantFormSection({
  heading = "Book a Consultation with our Expert Implantologist in Kolkata",
  source = "reach-out",
}) {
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
    const trimmedPhone = formData.phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, "");

    if (!trimmedPhone) {
      return "Phone number is required.";
    }
    if (/[a-zA-Z]/.test(trimmedPhone)) {
      return "Phone number cannot contain letters.";
    }
    if (digitsOnly.length < 6) {
      return "Please enter a valid phone number (at least 6 digits).";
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
          email: formData.email.trim(),
          message: formData.message.trim(),
          source,
        }),
      });

      const resData = await response.json().catch(() => ({}));

      if (!response.ok || resData.success === false) {
        throw new Error(
          resData.message || "Could not submit your message. Please try again."
        );
      }

      setStatus({
        type: "success",
        text: resData.message || "Thank you! We will get back to you shortly.",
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
    <section id="reach-out" className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto px-4 sm:px-6">
        {/* Heading */}
        <h2 className="text-center text-xl font-bold tracking-tight text-[#1d2d5c] sm:text-2xl">
          {heading}
        </h2>

        {/* Form Card */}
        <div className="mt-6 mx-auto max-w-2xl rounded-[12px] border-[3px] border-solid border-[#6ec1e4] bg-white px-6 py-8 shadow-[0_0_10px_0_rgba(0,0,0,0.5)] sm:px-4 sm:py-10">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto max-w-[410px] space-y-5"
          >
            {/* Name */}
            <div>
              <label
                htmlFor="reach-out-name"
                className="mb-1.5 block text-xs font-medium text-[#32a8e2] sm:text-[13px]"
              >
                Name
              </label>
              <input
                id="reach-out-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                className="h-10 w-full border border-gray-300 bg-white px-3 text-sm text-gray-800 focus:border-[#32a8e2] focus:outline-none"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="reach-out-phone"
                className="mb-1.5 block text-xs font-medium text-[#32a8e2] sm:text-[13px]"
              >
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="reach-out-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                autoComplete="tel"
                className="h-10 w-full border border-gray-300 bg-white px-3 text-sm text-gray-800 focus:border-[#32a8e2] focus:outline-none"
              />
            </div>

            {/* Email Id */}
            <div>
              <label
                htmlFor="reach-out-email"
                className="mb-1.5 block text-xs font-medium text-[#32a8e2] sm:text-[13px]"
              >
                Email Id
              </label>
              <input
                id="reach-out-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                className="h-10 w-full border border-gray-300 bg-white px-3 text-sm text-gray-800 focus:border-[#32a8e2] focus:outline-none"
              />
            </div>

            {/* Your Message */}
            <div>
              <label
                htmlFor="reach-out-message"
                className="mb-1.5 block text-xs font-medium text-[#32a8e2] sm:text-[13px]"
              >
                Your Message
              </label>
              <textarea
                id="reach-out-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full resize-y border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 focus:border-[#32a8e2] focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#2ca7e0] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1e93ca] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </div>

            {/* Inline Status Feedback */}
            {status.type && (
              <p
                role="status"
                className={`text-center text-xs font-medium ${
                  status.type === "success"
                    ? "text-emerald-600"
                    : "text-rose-600"
                }`}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
