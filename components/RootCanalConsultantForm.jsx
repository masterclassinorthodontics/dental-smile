"use client";

import React, { useState } from "react";

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export default function RootCanalConsultationSection({
  heading = "Book Your Painless Root Canal Consultation in Kolkata",
  endpoint = "/api/contact.php",
  source = "root-canal-treatment",
  id = "reach-out",
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status.type !== "idle") {
      setStatus({ type: "idle", message: "" });
    }
  }

  function validate() {
    const nextErrors = {};
    const digitsOnly = form.phone.replace(/\D/g, "");

    if (!digitsOnly) {
      nextErrors.phone = "Phone number is required.";
    } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    return nextErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({
        type: "error",
        message: "Please check the required fields below.",
      });
      return;
    }

    setStatus({ type: "submitting", message: "" });

    try {
      const payload = new URLSearchParams({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        source,
      });

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: payload.toString(),
      });

      const contentType = response.headers.get("content-type") || "";
      let data = null;

      if (contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();
        try {
          data = JSON.parse(text);
        } catch {
          data = { ok: response.ok, message: text };
        }
      }

      if (!response.ok || data?.success === false || data?.ok === false) {
        throw new Error(
          data?.message || "Could not submit your request. Please try again."
        );
      }

      setForm(INITIAL_FORM);
      setErrors({});
      setStatus({
        type: "success",
        message:
          data?.message ||
          "Thank you! Our team will contact you shortly to confirm your consultation.",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err?.message || "Something went wrong. Please try again later.",
      });
    }
  }

  return (
    <section id={id} className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-bold leading-snug text-black sm:text-3xl lg:text-[32px]">
          {heading}
        </h2>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          {/* Name */}
          <div>
            <label
              htmlFor="rct-name"
              className="block text-[13px] font-medium text-[#2ca7e0]"
            >
              Name
            </label>
            <input
              id="rct-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              className="mt-1.5 h-11 w-full rounded-[2px] border border-gray-300 bg-white px-3.5 text-sm text-gray-900 outline-none transition-colors focus:border-[#2ca7e0]"
            />
          </div>

          {/* Phone Number * */}
          <div>
            <label
              htmlFor="rct-phone"
              className="block text-[13px] font-medium text-[#2ca7e0]"
            >
              Phone Number <span className="text-[#2ca7e0]">*</span>
            </label>
            <input
              id="rct-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "rct-phone-error" : undefined}
              className={`mt-1.5 h-11 w-full rounded-[2px] border bg-white px-3.5 text-sm text-gray-900 outline-none transition-colors focus:border-[#2ca7e0] ${
                errors.phone ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.phone && (
              <p
                id="rct-phone-error"
                className="mt-1 text-xs text-red-600"
              >
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email Id */}
          <div>
            <label
              htmlFor="rct-email"
              className="block text-[13px] font-medium text-[#2ca7e0]"
            >
              Email Id
            </label>
            <input
              id="rct-email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "rct-email-error" : undefined}
              className={`mt-1.5 h-11 w-full rounded-[2px] border bg-white px-3.5 text-sm text-gray-900 outline-none transition-colors focus:border-[#2ca7e0] ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p
                id="rct-email-error"
                className="mt-1 text-xs text-red-600"
              >
                {errors.email}
              </p>
            )}
          </div>

          {/* Your Message */}
          <div>
            <label
              htmlFor="rct-message"
              className="block text-[13px] font-medium text-[#2ca7e0]"
            >
              Your Message
            </label>
            <textarea
              id="rct-message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              className="mt-1.5 w-full resize-y rounded-[2px] border border-gray-300 bg-white p-3.5 text-sm text-gray-900 outline-none transition-colors focus:border-[#2ca7e0]"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status.type === "submitting"}
            className="h-11 w-full cursor-pointer rounded-[2px] bg-[#2ca7e0] text-sm font-medium text-white transition-colors hover:bg-[#1f95cc] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status.type === "submitting" ? "Submitting..." : "Submit"}
          </button>

          {/* Status Feedback */}
          {status.type === "success" && (
            <p
              role="status"
              className="rounded-[2px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
            >
              {status.message}
            </p>
          )}
          {status.type === "error" && (
            <p
              role="alert"
              className="rounded-[2px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {status.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
