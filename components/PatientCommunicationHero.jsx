"use client";

import React, { useState } from "react";

const DEFAULT_HERO_DATA = {
  eyebrow: "First Time In Kolkata",
  heading: "Patient Communication Mastery Course",
  description:
    "Do you want to grow, and have patients put faith in your dental practice? Enroll in the full-day course of Mission Smile. Be an expert at communicating with patients, get more cases and improve relationships with patients, long-term.",
  backgroundImage: "https://www.missionsmile.net/wp-content/uploads/2025/10/Patient-Communication-Mastery-2.webp", // Replace with your actual image path
  formTitle: "ENROLL NOW",
  submitLabel: "submit",
  scrollTargetId: "implantology-details",
};

export default function PatientCommunicationHeroSection({ 
  data = DEFAULT_HERO_DATA,
  onSubmit,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number";
    } else if (!/^[0-9+\-\s()]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (typeof onSubmit === "function") {
      onSubmit(formData);
    }

    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "" });
  };

  const handleScrollDown = () => {
    if (!data.scrollTargetId) return;
    const el = document.getElementById(data.scrollTargetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative w-full min-h-[80vh] lg:min-h-[80vh] flex items-start overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${data.backgroundImage})`,
      }}
    >
      {/* Background Image */}
      <img
        src={data.bgImage}
        alt={data.bgAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Background Image */}
      <img
        src={data.bgImage}
        alt={data.bgAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Color Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[rgb(32,32,95,0.5)]"
      />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Side: Text Content */}
          <div className="lg:col-span-7 text-left text-white">
            <p className="text-sm font-medium tracking-wide text-white/95 sm:text-base">
              {data.eyebrow}
            </p>

            <h1 className="mt-3 max-w-xl text-3xl font-bold leading-tight sm:text-4xl lg:text-[42px]">
              {data.heading}
            </h1>

            {/* White Horizontal Divider */}
            <div className="mt-6 h-[2px] w-44 bg-white" />

            <p className="mt-6 max-w-lg text-sm font-medium leading-relaxed text-white/95 sm:text-[15px]">
              {data.description}
            </p>
          </div>

          {/* Right Side: Translucent Enroll Now Form Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[380px] overflow-hidden rounded-xl border-[2px] border-[#E5E5E5] bg-black/25 shadow-xl backdrop-blur-[3px]">
              {/* Light Gray Header Bar */}
              <div className="bg-[#e5e5e5] py-3.5 text-center">
                <h2 className="text-base font-bold tracking-wider text-[#6e1518] sm:text-lg">
                  {data.formTitle}
                </h2>
              </div>

              {/* Form Body */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 px-7 py-8"
              >
                {/* Name Field */}
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Name"
                    className="w-full border-b border-white/80 bg-transparent pb-2 text-sm text-white placeholder-white/90 focus:border-white focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-200">{errors.name}</p>
                  )}
                </div>

                {/* Email Field (Optional) */}
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email (Optional)"
                    className="w-full border-b border-white/80 bg-transparent pb-2 text-sm text-white placeholder-white/90 focus:border-white focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-200">{errors.email}</p>
                  )}
                </div>

                {/* Phone Field */}
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone No."
                    className="w-full border-b border-white/80 bg-transparent pb-2 text-sm text-white placeholder-white/90 focus:border-white focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-200">{errors.phone}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    className="w-40 rounded-sm bg-[#e5e5e5] py-2.5 text-sm font-medium text-[#6e1518] transition-colors hover:bg-white cursor-pointer"
                  >
                    {data.submitLabel}
                  </button>
                </div>

                {submitted && (
                  <p className="text-center text-xs font-medium text-emerald-200">
                    Thank you! We will contact you shortly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Center Scroll Down Indicator */}
      <button
        type="button"
        onClick={handleScrollDown}
        aria-label="Scroll down"
        className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-white/95 transition-opacity hover:opacity-100 opacity-85 cursor-pointer"
      >
        <svg
          className="h-5 w-5 animate-bounce"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
        <span className="text-xs font-medium tracking-wide">Scroll Down</span>
      </button>
    </section>
  );
}
