"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PhoneCall, X } from "lucide-react";

const ENDPOINT_URL =
  process.env.NEXT_PUBLIC_APPOINTMENT_API_URL || "/api/book-appointment.php";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function AppointmentModalTrigger() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: null, text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Trigger open on every new page, refresh, or new tab
  useEffect(() => {
    const timer = setTimeout(() => {
      openModal();
    }, 5000);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Handle Escape key and body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        closeModal();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function openModal() {
    setIsOpen(true);
    setStatus({ type: null, text: "" });
    // Small delay so the browser applies the initial off-center transform before animating in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    });
  }

  function closeModal() {
    setIsVisible(false);
    setTimeout(() => {
      setIsOpen(false);
    }, 300);
  }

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
      return "Please enter a valid phone number (at least 6 digits).";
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
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
          source: "floating-appointment-modal",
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
    <>
      {/* Fixed Vertical Button on Right Edge */}
        <button
        type="button"
        onClick={openModal}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="fixed right-0 top-1/2 z-40 -translate-y-1/2 rounded-r-md bg-[#2196F3] px-3.5 py-3 text-[12px] font-semibold tracking-wider text-white shadow-lg transition-colors duration-600 ease-out hover:bg-black [writing-mode:vertical-rl] rotate-180"
        >
        BOOK AN APPOINTMENT
        </button>

      {/* Overlay + Slide-From-Top Modal */}
      {isOpen && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 transition-opacity duration-300 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-modal-title"
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-[600px] overflow-hidden rounded-md bg-white shadow-2xl transition-all duration-300 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "-translate-y-16 opacity-0"
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-gray-200 px-6 py-4">
              <h2
                id="appointment-modal-title"
                className="pr-4 text-xl font-normal leading-snug text-gray-900 sm:text-[22px]"
              >
                Book An Appointment or Request A Quick Call Back
              </h2>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close appointment popup"
                className="mt-1 shrink-0 text-gray-500 transition-colors hover:text-gray-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body: 2 Columns */}
            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-12">
              {/* Left: Blue Call Box */}
              <div className="flex items-center sm:col-span-4">
                <a
                  href="tel:+918981222220"
                  className="flex w-full flex-col items-center justify-center rounded-sm bg-[#1ea1db] px-4 py-8 text-center text-white transition-colors hover:bg-[#178bbf]"
                >
                  <PhoneCall className="h-10 w-10 fill-white text-white" />
                  <span className="mt-3 text-[15px] font-semibold tracking-wide">
                    +91-89812 22220
                  </span>
                </a>
              </div>

              {/* Right: Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-3 sm:col-span-8"
              >
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Full Name"
                  required
                  autoComplete="name"
                  className="h-10 w-full rounded-[3px] border border-gray-300 bg-white px-3 text-[13px] text-gray-800 placeholder:text-gray-500 focus:border-[#29ABE2] focus:outline-none"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email (Optional)"
                  autoComplete="email"
                  className="h-10 w-full rounded-[3px] border border-gray-300 bg-white px-3 text-[13px] text-gray-800 placeholder:text-gray-500 focus:border-[#29ABE2] focus:outline-none"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone No*"
                  required
                  autoComplete="tel"
                  className="h-10 w-full rounded-[3px] border border-gray-300 bg-white px-3 text-[13px] text-gray-800 placeholder:text-gray-500 focus:border-[#29ABE2] focus:outline-none"
                />

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell Us About Your Dental Concern"
                  required
                  rows={4}
                  className="w-full resize-y rounded-[3px] border border-gray-300 bg-white p-3 text-[13px] text-gray-800 placeholder:text-gray-500 focus:border-[#29ABE2] focus:outline-none"
                />

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-[2px] bg-[#29ABE2] px-8 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Submitting..." : "SUBMIT"}
                  </button>
                </div>

                {status.type && (
                  <p
                    role="status"
                    className={`text-xs font-medium ${
                      status.type === "success"
                        ? "text-emerald-700"
                        : "text-red-600"
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
