"use client";

import { useState } from "react";
import { ChevronsDown, CheckCircle2, AlertCircle } from "lucide-react";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
};

export default function DrAngshumanBhattacharya({
  bgImage = "https://www.missionsmile.net/wp-content/uploads/2025/09/our_mission_banner_img.webp",
  bgAlt = "Dr. Angshuman Bhattacharya",
  name = "Dr. Angshuman Bhattacharya",
  description = "Looking for an experienced orthodontist in Kolkata? Dr. Angshuman Bhattacharya offers advanced orthodontic care backed by decades of expertise. From Invisalign to complex orthodontic treatments, he delivers personalized solutions for every smile. Trust a specialist with global training and certifications to transform your dental health. Schedule a consultation today for confident, lasting results with one of Kolkata's top orthodontists.",
  contactEndpoint = "/api/contact.php",
  scrollTargetId = "doctor-details",
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: null, text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name: fieldName, value } = e.target;
    setForm((prev) => ({ ...prev, [fieldName]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: null, text: "" });

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();
    const cleanPhone = form.phone.replace(/[^\d+]/g, "");

    if (!cleanName) {
      setStatus({ type: "error", text: "Please enter your name." });
      return;
    }
    if (cleanPhone.replace(/\D/g, "").length < 6) {
      setStatus({ type: "error", text: "Please enter a valid phone number." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          message: `Appointment request for ${name}`,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not submit your request.");
      }

      setStatus({
        type: "success",
        text: data.message || "Appointment request received.",
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: "error",
        text: err.message || "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleScrollDown = () => {
    const target = document.getElementById(scrollTargetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full min-h-[520px] lg:min-h-[580px] overflow-hidden bg-[#1D2227] text-white flex items-center">
      {/* Full-bleed background photo */}
      <img
        src={bgImage}
        alt={bgAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark scrim for readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/45"
      />

      {/* Main 2-Column Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Heading + Divider + Bio */}
          <div className="lg:col-span-7 max-w-xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] tracking-tight text-white">
              {name}
            </h1>

            <div className="my-5 h-[1.5px] w-full max-w-md bg-white/80" />

            <p className="text-sm sm:text-[15px] leading-[1.7] text-white/95 font-normal">
              {description}
            </p>
          </div>

          {/* Right: Glassmorphic Appointment Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm rounded-[14px] border border-white/60 bg-white/15 backdrop-blur-md overflow-hidden shadow-2xl">
              {/* Top Header Bar */}
              <div className="bg-[#E5E2DC] px-5 py-3.5 text-center">
                <h2 className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#4A2511]">
                  BOOK AN APPOINTMENT
                </h2>
              </div>

              {/* Form Body */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="px-7 pt-6 pb-7 space-y-6"
              >
                <div>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name"
                    required
                    className="w-full border-b border-white/85 bg-transparent pb-2.5 text-sm text-white placeholder:text-white/85 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email (Optional)"
                    className="w-full border-b border-white/85 bg-transparent pb-2.5 text-sm text-white placeholder:text-white/85 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone No."
                    required
                    className="w-full border-b border-white/85 bg-transparent pb-2.5 text-sm text-white placeholder:text-white/85 focus:border-white focus:outline-none"
                  />
                </div>

                {status.type && (
                  <div
                    role="status"
                    className={`flex items-center gap-2 rounded-[4px] px-3 py-2 text-xs ${
                      status.type === "success"
                        ? "bg-emerald-950/75 border border-emerald-400/50 text-emerald-200"
                        : "bg-rose-950/75 border border-rose-400/50 text-rose-200"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <div className="pt-1 flex justify-center">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-w-[140px] rounded-[3px] bg-[#E5E2DC] hover:bg-white disabled:opacity-60 px-6 py-2.5 text-xs font-medium tracking-wide text-[#4A2511] transition-colors cursor-pointer"
                  >
                    {submitting ? "Sending..." : "submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Down Indicator */}
      <button
        type="button"
        onClick={handleScrollDown}
        aria-label="Scroll Down"
        className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-0.5 text-white/90 hover:text-white transition-colors cursor-pointer"
      >
        <ChevronsDown className="h-5 w-5 animate-bounce" />
        <span className="text-[11px] font-medium tracking-wide">
          Scroll Down
        </span>
      </button>
    </section>
  );
}
