"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Footer from "@/components/Footer";

const DEFAULT_TREATMENTS = [
  "Dental Implants",
  "Root Canal Treatment",
  "Teeth Whitening",
  "Dental Crowns & Bridges",
  "Orthodontics & Braces",
  "Clear Aligners",
  "Cosmetic Dentistry",
  "General Dentistry",
  "Child Dentistry",
  "Other"
];

const DEFAULT_TIME_SLOTS = [
  "Morning",
  "Afternoon",
  "Evening",
];

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  email: "",
  treatment: "",
  preferredDate: "",
  preferredTime: "",
  concern: "",
};

export default function BookAppointmentSection({
  heading = "Book a Dental Appointment in Kolkata",
  subtitle = "Take the first step towards a healthier smile. Book your dental appointment with our experienced dental team in Kolkata and receive personalised care tailored to your dental needs.",
  submitLabel = "Book Dental Appointment",
  treatments = DEFAULT_TREATMENTS,
  timeSlots = DEFAULT_TIME_SLOTS,
  onSubmit,
  className = "",
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.type !== "idle") {
      setStatus({ type: "idle", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.fullName.trim() || !form.phone.trim() || !form.treatment) {
      setStatus({
        type: "error",
        message: "Please fill in your Full Name, Phone Number, and Treatment.",
      });
      return;
    }

    setStatus({ type: "submitting", message: "" });

    try {
      if (onSubmit) {
        await onSubmit(form);
      }
      setStatus({
        type: "success",
        message:
          "Appointment request received. Our Kolkata team will call you shortly to confirm your slot.",
      });
      setForm(INITIAL_FORM);
    } catch {
      setStatus({
        type: "error",
        message: "Could not submit your request. Please try again.",
      });
    }
  };

  return (
    <section className={`w-full bg-white py-10 ${className}`}>
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[8px] border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
          {/* Top royal-blue accent bar */}
          <div className="h-[4px] w-full bg-[#0D6DF8]" />

          <div className="px-5 py-8 sm:px-12 sm:py-10">
            <h2 className="text-center text-2xl font-normal tracking-tight text-[#111827] sm:text-[32px]">
              {heading}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-[#1f2937] sm:text-[13.5px]">
              {subtitle}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Full Name */}
                <input
                  type="text"
                  name="fullName"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Full Name*"
                  aria-label="Full Name"
                  className="h-11 w-full rounded-[4px] border border-[#6b7280] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#6b7280] focus:border-[#0069BD] focus:outline-none"
                />

                {/* Phone Number */}
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number*"
                  aria-label="Phone Number"
                  className="h-11 w-full rounded-[4px] border border-[#6b7280] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#6b7280] focus:border-[#0069BD] focus:outline-none"
                />

                {/* Email Address */}
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address*"
                  aria-label="Email Address"
                  className="h-11 w-full rounded-[4px] border border-[#6b7280] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#6b7280] focus:border-[#0069BD] focus:outline-none"
                />

                {/* Select Treatment */}
                <div className="relative">
                  <select
                    name="treatment"
                    required
                    value={form.treatment}
                    onChange={handleChange}
                    aria-label="Select Treatment"
                    className={`h-11 w-full appearance-none rounded-[4px] border border-[#6b7280] bg-white py-2 pr-10 pl-3.5 text-sm focus:border-[#0069BD] focus:outline-none ${
                      form.treatment ? "text-[#111827]" : "text-[#111827]"
                    }`}
                  >
                    <option value="">Select Treatment*</option>
                    {treatments.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#111827]"
                  />
                </div>

                {/* Preferred Date */}
                <input
                  type="date"
                  name="preferredDate"
                  value={form.preferredDate}
                  onChange={handleChange}
                  aria-label="Preferred Date"
                  className="h-11 w-full rounded-[4px] border border-[#6b7280] bg-white px-3.5 text-sm text-[#111827] focus:border-[#0069BD] focus:outline-none"
                />

                {/* Preferred Time */}
                <div className="relative">
                  <select
                    name="preferredTime"
                    value={form.preferredTime}
                    onChange={handleChange}
                    aria-label="Preferred Time"
                    className="h-11 w-full appearance-none rounded-[4px] border border-[#6b7280] bg-white py-2 pr-10 pl-3.5 text-sm text-[#111827] focus:border-[#0069BD] focus:outline-none"
                  >
                    <option value="">Preferred Time</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#111827]"
                  />
                </div>
              </div>

              {/* Dental Concern */}
              <textarea
                name="concern"
                rows={5}
                value={form.concern}
                onChange={handleChange}
                placeholder="Tell us about your dental concern"
                aria-label="Tell us about your dental concern"
                className="w-full resize-y rounded-[4px] border border-[#6b7280] bg-white p-3.5 text-sm text-[#111827] placeholder:text-[#6b7280] focus:border-[#0069BD] focus:outline-none"
              />

              {status.message && (
                <p
                  role="status"
                  className={`text-center text-sm ${
                    status.type === "error" ? "text-red-600" : "text-emerald-700"
                  }`}
                >
                  {status.message}
                </p>
              )}

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-[3px] bg-[#00a8e8] px-6 text-[13px] font-medium text-white transition-colors
                  duration-800 ease-out hover:bg-[#000] disabled:opacity-60"
                >
                  {status.type === "submitting" ? "Submitting..." : submitLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
}
