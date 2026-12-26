"use client";

import React, { useState } from "react";
import { ChevronsDown } from "lucide-react";

const ENDPOINT_URL =
  process.env.NEXT_PUBLIC_APPOINTMENT_API_URL || "/api/book-appointment.php";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
};

const DEFAULT_HERO = {
  eyebrow: "Mission Smile Dental Clinic Kolkata",
  heading: "Clear Aligner Providers in Kolkata",
  description:
    "Are you looking for an effective and affordable solution to achieve a beautiful smile? Look no further! Mission Smile is your trusted destination for top-rated clear aligner treatment in Kolkata. With our advanced and high-quality clear aligners, we are dedicated to helping you achieve the smile of your dreams. Say goodbye to misaligned teeth and hello to a confident, radiant smile!",
  bgImage:
    "https://www.missionsmile.net/wp-content/uploads/2026/08/top-invisible-dental-braces-kolkata.webp",
  bgAlt: "Patient holding dental aligner model smiling with braces",
  scrollTargetId: "book-appointment",
};

export default function ClearAlignerHeroSection({ data = DEFAULT_HERO }) {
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
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: "Requested callback from Invisible Dental Braces Hero",
          source: "invisible-braces-hero",
        }),
      });

      const resData = await response.json().catch(() => ({}));

      if (!response.ok || resData.success === false) {
        throw new Error(
          resData.message || "Could not submit your request. Please try again."
        );
      }

      setStatus({
        type: "success",
        text: resData.message || "Thank you! We will call you shortly.",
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

  function handleScrollDown() {
    const target = document.getElementById(data.scrollTargetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  }

  return (
    <section className="relative flex min-h-[520px] w-full items-center overflow-hidden bg-[#4f5d88] text-white lg:min-h-[600px]">
      {/* Background Image */}
      <img
        src={data.bgImage}
        alt={data.bgAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Slate-Blue Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(47,62,107,0.82)_0%,rgba(67,82,126,0.52)_52%,rgba(47,62,107,0.78)_100%)]"
      />

      {/* Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Copy */}
        <div className="space-y-4 lg:col-span-7">
          <p className="text-xs font-light tracking-wide text-white/90 sm:text-sm">
            {data.eyebrow}
          </p>

          <h1 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
            {data.heading}
          </h1>

          <div className="h-[1.5px] w-16 bg-white/80" />

          <p className="max-w-xl text-sm leading-relaxed text-white/90 sm:text-[15px]">
            {data.description}
          </p>
        </div>

        {/* Right: Appointment Card */}
        <div className="w-full max-w-[360px] justify-self-center lg:col-span-5 lg:justify-self-end">
          <div className="overflow-hidden rounded-[12px] border border-white/60 bg-[#3d4d7a]/65 shadow-2xl backdrop-blur-[2px]">
            <div className="bg-[#e6e6e6] px-5 py-3.5 text-center">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#5e1f1c] sm:text-[13px]">
                BOOK AN APPOINTMENT
              </h2>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 px-6 pt-6 pb-7"
            >
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                  autoComplete="name"
                  className="w-full border-b border-white/60 bg-transparent pb-2 text-xs text-white placeholder:text-white/80 focus:border-white focus:outline-none sm:text-[13px]"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email (Optional)"
                  autoComplete="email"
                  className="w-full border-b border-white/60 bg-transparent pb-2 text-xs text-white placeholder:text-white/80 focus:border-white focus:outline-none sm:text-[13px]"
                />
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone No."
                  required
                  autoComplete="tel"
                  className="w-full border-b border-white/60 bg-transparent pb-2 text-xs text-white placeholder:text-white/80 focus:border-white focus:outline-none sm:text-[13px]"
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-w-[128px] rounded-[4px] bg-[#e6e6e6] px-6 py-2 text-xs font-medium lowercase tracking-wide text-[#2b2b2b] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "submitting..." : "submit"}
                </button>
              </div>

              {status.type && (
                <p
                  role="status"
                  className={`text-center text-xs font-medium ${
                    status.type === "success"
                      ? "text-emerald-200"
                      : "text-rose-200"
                  }`}
                >
                  {status.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Down Cue */}
      <button
        type="button"
        onClick={handleScrollDown}
        aria-label="Scroll down"
        className="group absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-white/90 transition-colors hover:text-white"
      >
        <ChevronsDown className="h-6 w-6 transition-transform duration-200 group-hover:translate-y-0.5" />
        <span className="text-[11px] tracking-wide">Scroll Down</span>
      </button>
    </section>
  );
}
