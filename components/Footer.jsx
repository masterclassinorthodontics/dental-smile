"use client";

import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Smartphone,
  Globe,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

// Reusable hover class: blue text + animated left-to-right underline
const linkClass =
  "relative inline-block hover:text-[#29B6F6] transition-colors duration-800 after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:h-[1px] after:w-full after:bg-[#29B6F6] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-800 after:ease-in-out";

export default function Footer({
  contactEndpoint = "/api/contact.php", // Or "https://www.missionsmile.net/api/contact.php"
  wfoBadgeSrc = "/images/WFO_logo.png",
  aaoBadgeSrc = "/images/AAO-logo.png",
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: null, text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: null, text: "" });

    const cleanName = form.name.trim();
    const cleanPhone = form.phone.replace(/[^\d+]/g, "");
    const cleanMessage = form.message.trim();
    const cleanEmail = form.email.trim();

    if (!cleanName) {
      setStatus({ type: "error", text: "Please enter your name." });
      return;
    }
    if (cleanPhone.replace(/\D/g, "").length < 6) {
      setStatus({ type: "error", text: "Please enter a valid phone number." });
      return;
    }
    if (!cleanMessage) {
      setStatus({ type: "error", text: "Please enter your message." });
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
          message: cleanMessage,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not send your message.");
      }

      setStatus({
        type: "success",
        text: data.message || "Thank you! Your message has been sent.",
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

  return (
    <footer className="w-full bg-[#043C54] text-white pt-14 pb-8 px-4 sm:px-8 lg:px-14">
      <div className="max-w-6xl mx-auto">
        {/* Top 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5">
            <h2 className="text-xl sm:text-2xl font-normal tracking-wide pb-2.5 border-b border-white/50 w-fit pr-10 mb-6">
              Contact info
            </h2>

            <ul className="space-y-4 text-xs text-white/90">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-white shrink-0" />
                <span>Registered Office Address: 38E, Garcha Road, 700019</span>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-white shrink-0" />
                <a href="mailto:msdkolkata@gmail.com" className={linkClass}>
                  E-Mail: msdkolkata@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-white shrink-0" />
                <a href="mailto:info@missionsmile.net" className={linkClass}>
                  E-Mail: info@missionsmile.net
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-white shrink-0" />
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  <span>Phone:</span>
                  <a href="tel:+913324618526" className={linkClass}>
                    +91-33-2461-8526
                  </a>
                  <span>|</span>
                  <a href="tel:+913324864395" className={linkClass}>
                    +91-33-2486 4395
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Smartphone className="w-4 h-4 mt-0.5 text-white shrink-0" />
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  <span>Mobile:</span>
                  <a href="tel:+919830146933" className={linkClass}>
                    +91-98301 46933
                  </a>
                  <span>|</span>
                  <a href="tel:+917044565039" className={linkClass}>
                    +91-70445 65039
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Globe className="w-4 h-4 mt-0.5 text-white shrink-0" />
                <div className="flex flex-wrap gap-x-1">
                  <span>For online appointment:</span>
                  <a href="tel:+918981222220" className={linkClass}>
                    +91-89812 22220
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Right: Contact Us Form */}
          <div className="lg:col-span-7">
            <h2 className="text-xl sm:text-2xl font-normal tracking-wide pb-2.5 border-b border-white/50 w-fit pr-10 mb-6">
              Contact Us
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full rounded-[3px] border-[1px] border-[#708791] bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email (Optional)"
                className="w-full rounded-[3px] border border-white/45 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
              />

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone No*"
                required
                className="w-full rounded-[3px] border border-white/45 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Message*"
                rows={4}
                required
                className="w-full rounded-[3px] border border-white/45 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none resize-y"
              />

              {status.type && (
                <div
                  role="status"
                  className={`flex items-center gap-2 rounded-[3px] px-3.5 py-2.5 text-sm ${
                    status.type === "success"
                      ? "bg-emerald-950/70 border border-emerald-400/50 text-emerald-200"
                      : "bg-rose-950/70 border border-rose-400/50 text-rose-200"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-1 inline-flex items-center justify-center bg-[#16A7E6] hover:bg-[#000] disabled:opacity-60 text-white text-xs font-semibold tracking-wider uppercase px-6 py-3 transition-colors cursor-pointer"
              >
                {submitting ? "SENDING..." : "SUBMIT"}
              </button>
            </form>
          </div>
        </div>

        {/* Accreditation Badges Row (below both columns, above brand line) */}
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <img
            src={wfoBadgeSrc}
            alt="World Federation of Orthodontists Fellow"
            className="h-14 w-auto object-contain"
            loading="lazy"
          />
          <img
            src={aaoBadgeSrc}
            alt="Member American Association of Orthodontists"
            className="h-12 w-auto object-contain"
            loading="lazy"
          />
        </div>

        {/* Bottom Brand Line */}
        <div className="mt-8 pt-2 text-center">
          <p className="text-lg sm:text-2xl font-medium text-white tracking-wide">
            &ldquo;Mission Smile Dental Centre is a brand of Mission Ms Smile&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
