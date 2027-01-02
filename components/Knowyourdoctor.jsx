"use client";

import { useState } from "react";
import { ChevronRight, CheckCircle2, AlertCircle } from "lucide-react";

const DEFAULT_CREDENTIALS = [
  "Bachelor of Dental Surgery, MCODS, Manipal, 2000",
  "Master of Dental Surgery (MDS), AIIMS, New Delhi, 2004",
  "Diplomate of National Boards in Orthodontics (DNB), New Delhi, 2005",
  "Fellow, World Federation of Orthodontists (updated 2023)",
  "International Member, American Association of Orthodontists (updated 2023)",
  "Formerly Chief Consultant Orthodontist to The Royal Family of Bhutan and Jigme Dorji Wangchuck National Referral Hospital, Thimpu, Bhutan",
  "Chief Consultant Orthodontist, Medica Super speciality Hospital",
  "Chief Consultant Orthodontist, Happy 2th Paediatric clinic",
  "Chief Consultant Orthodontist, Mission Smile Dental Center, Kolkata",
  "Formerly Chief Orthodontist, Apollo Clinics, Salt Lake City Centre",
  "Formerly Chief Consultant Orthodontist, Apollo Gleneagles, Kolkata",
  "Formerly Chief Consultant Orthodontist in Dr. Barin Roy's Clinic @3 Waterloo Street",
  "National Speaker in Indian Orthodontic Conferences, Bhubaneswar, 2019",
  "National Speaker in Indian Dental Conferences, 2018",
  "Speaker in Chinese Dental Association Annual Conference, Dec 2019",
  "Chairperson in International ICS-MYC 2017, Symposium in Prague, Czech Republic in association with Czech Orthodontic Society",
  "Certificate from Dr. Rafi Romano of Italy in Lingual Orthodontics, May 2009",
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export default function KnowYourDoctorSection({
  id = "doctor-details",
  heading = "Know Your Doctor",
  doctorImage = "https://www.missionsmile.net/wp-content/uploads/2025/09/dr_angshuman.webp",
  doctorAlt = "Dr. Angshuman Bhattacharya speaking at a conference",
  credentials = DEFAULT_CREDENTIALS,
  contactEndpoint = "/api/contact.php",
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
    const cleanEmail = form.email.trim();
    const cleanMessage = form.message.trim();

    if (cleanPhone.replace(/\D/g, "").length < 6) {
      setStatus({
        type: "error",
        text: "Please enter a valid Phone Number.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          message: cleanMessage || `Inquiry for ${heading}`,
          source: "know-your-doctor",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not submit your inquiry.");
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
    <section
      id={id}
      className="w-full bg-white py-10 sm:py-14 px-2 sm:px-6 lg:px-10"
    >
      <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
        {/* Left Column: Image on Top + Form Below (determines scroll height) */}
        <div className="lg:col-span-6 space-y-8">
          <div className="w-full overflow-hidden bg-[#F1F6FA] shadow-sm">
            <img
              src={doctorImage}
              alt={doctorAlt}
              className="block w-full h-auto object-cover"
            />
          </div>

          <div className="rounded-[12px] border-2 border-[#35BCEF] bg-white px-6 sm:px-10 py-8 sm:py-10 shadow-[0_6px_18px_rgba(0,0,0,0.12)]">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="kyd-name"
                  className="block text-sm font-medium text-[#16A7DF] mb-1.5"
                >
                  Name
                </label>
                <input
                  id="kyd-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#16A7DF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="kyd-phone"
                  className="block text-sm font-medium text-[#16A7DF] mb-1.5"
                >
                  Phone Number <span className="text-[#E11D48]">*</span>
                </label>
                <input
                  id="kyd-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#16A7DF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="kyd-email"
                  className="block text-sm font-medium text-[#16A7DF] mb-1.5"
                >
                  Email Id
                </label>
                <input
                  id="kyd-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#16A7DF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="kyd-message"
                  className="block text-sm font-medium text-[#16A7DF] mb-1.5"
                >
                  Your Message
                </label>
                <textarea
                  id="kyd-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-[#222222] focus:border-[#16A7DF] focus:outline-none resize-y"
                />
              </div>

              {status.type && (
                <div
                  role="status"
                  className={`flex items-center gap-2 rounded-[4px] px-3.5 py-2.5 text-xs ${
                    status.type === "success"
                      ? "bg-emerald-50 border border-emerald-300 text-emerald-800"
                      : "bg-rose-50 border border-rose-300 text-rose-800"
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

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#16A7DF] hover:bg-[#0B8EC2] disabled:opacity-60 text-white text-sm font-medium py-3 transition-colors cursor-pointer"
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Sticky Credentials List */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <h2 className="text-center text-2xl sm:text-[28px] font-semibold text-[#0B2D5B] mb-6">
            {heading}
          </h2>

          <ul className="space-y-3 text-sm sm:text-[18px] leading-relaxed text-[#222222]">
            {credentials.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <ChevronRight width={10} height={16} strokeWidth={3.5} className="h-4 w-4 mt-1 shrink-0 text-[25px] text-[#1f205e]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
