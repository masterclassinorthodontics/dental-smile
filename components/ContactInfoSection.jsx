"use client";

import React, { useState } from "react";
import { Home, Mail, Phone } from "lucide-react";

export default function ContactInfoSection({
  endpoint = "",
  mapUrl = "https://maps.google.com/?q=38E+Garcha+Rd,+Dover+Terrace,+Ballygunge,+Kolkata,+West+Bengal+700019",
  imageSrc = "https://www.missionsmile.net/wp-content/uploads/2025/09/Root-canal-treatment-1.webp",
  onSubmitSuccess,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== "idle") {
      setStatus({ type: "idle", text: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.phone.trim()) {
      setStatus({ type: "error", text: "Please enter your phone number." });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!res.ok) {
          throw new Error("Request failed");
        }
      }

      if (typeof onSubmitSuccess === "function") {
        onSubmitSuccess(formData);
      }

      setStatus({
        type: "success",
        text: "Thank you! Your inquiry has been submitted.",
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        text: "Could not submit right now. Please call us or try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="mission-smile-contact"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Card: Brand & Contact Info */}
          <div className="border border-gray-200 bg-white p-6 ![box-shadow:1px_1px_5px_1px_#000] sm:p-8 lg:col-span-6">
            <h2 className="text-2xl font-extrabold leading-tight text-black sm:text-[28px]">
              &ldquo;Mission Smile Dental Centre is a brand of Mission Ms
              Smile&rdquo;
            </h2>

            <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
              {/* Photo + FIND US button */}
              <div className="shrink-0 sm:w-44">
                <img
                  src={imageSrc}
                  alt="Dental specialist examining a patient at Mission Smile Dental Centre"
                  loading="lazy"
                  className="h-32 w-full object-cover shadow-sm"
                />

                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-[3px] bg-[#18a3dc] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#1189bc]"
                >
                  FIND US
                </a>
              </div>

              {/* Contact Rows */}
              <div className="flex-1 space-y-4 text-[13.5px] leading-snug text-gray-900">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-[#18a3dc] text-white">
                    <Home className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-bold text-black">
                      Registered Office Address:
                    </p>
                    <p className="mt-0.5 text-gray-800">
                      38E, Garcha Rd, Dover Terrace, Ballygunge, Kolkata, West
                      Bengal 700019, India
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-[#18a3dc] text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <a
                    href="mailto:msdckolkata@gmail.com"
                    className="text-gray-900 transition hover:text-[#18a3dc]"
                  >
                    msdckolkata@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-[#18a3dc] text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <a
                    href="mailto:info@missionsmile.net"
                    className="text-gray-900 transition hover:text-[#18a3dc]"
                  >
                    info@missionsmile.net
                  </a>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-[#18a3dc] text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <a
                      href="tel:+913324618526"
                      className="hover:text-[#18a3dc]"
                    >
                      +91-33-2461-8526
                    </a>
                    <span className="text-gray-400">|</span>
                    <a
                      href="tel:+918981222220"
                      className="hover:text-[#18a3dc]"
                    >
                      +91-89812 22220
                    </a>
                    <span className="text-gray-400">|</span>
                    <a
                      href="tel:+913324864395"
                      className="hover:text-[#18a3dc]"
                    >
                      +91-33-2486 4395
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-[#18a3dc] text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <a
                      href="tel:+919830146933"
                      className="hover:text-[#18a3dc]"
                    >
                      +91-98301 46933
                    </a>
                    <span className="text-gray-400">|</span>
                    <a
                      href="tel:+917044565039"
                      className="hover:text-[#18a3dc]"
                    >
                      +91-7044565039
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Contact Form */}
          <div className="border border-gray-200 bg-white p-6 ![box-shadow:1px_1px_5px_1px_#000] sm:p-8 lg:col-span-6">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="ms-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="ms-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full rounded-[3px] border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#18a3dc] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ms-email" className="sr-only">
                  Email (Optional)
                </label>
                <input
                  id="ms-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email (Optional)"
                  className="w-full rounded-[3px] border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#18a3dc] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ms-phone" className="sr-only">
                  Phone No*
                </label>
                <input
                  id="ms-phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone No*"
                  className="w-full rounded-[3px] border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#18a3dc] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="ms-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="ms-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  className="w-full resize-y rounded-[3px] border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#18a3dc] focus:outline-none"
                />
              </div>

              {status.type !== "idle" && (
                <p
                  role="status"
                  className={`text-sm font-medium ${
                    status.type === "success"
                      ? "text-emerald-700"
                      : "text-red-600"
                  }`}
                >
                  {status.text}
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center rounded-[3px] bg-[#18a3dc] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#1189bc] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? "SUBMITTING..." : "SUBMIT"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
