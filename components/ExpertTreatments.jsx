"use client";

import React from "react";
import Link from "next/link";

export default function ExpertTreatments() {
  return (
    <section className="w-full bg-[#f4f8fc] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left: Text Content & Button */}
          <div className="w-full text-left">
            <h2 className="text-2xl font-light leading-snug tracking-tight text-gray-800 sm:text-3xl md:text-[36px] md:leading-[1.25]">
              Expert-Led Dental Treatments in Kolkata
            </h2>

            <p className="mt-5 text-[15px] font-normal leading-relaxed text-gray-700">
              Mission Smile Dental Clinic is a comfort-focused dental care
              clinic, and patient experience is of utmost importance to us. Your
              love and trust inspire us to offer you only the best dental
              treatments. We provide a wide range of dental services&ndash; from
              routine care, cosmetic dentistry, orthodontic solutions, dental
              implants, to prosthodontics &ndash; we have solutions for all your
              oral health woes.
            </p>

            <div className="mt-8">
              <Link
                href="/book-an-appointment"
                className="inline-block bg-[#29ABE2] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
              >
                Make Appointment
              </Link>
            </div>
          </div>

          {/* Right: Image */}
          <div className="w-full overflow-hidden">
            <img
              src="/images/best-dental-clinic-in-south-kolkata.webp"
              alt="Dental implant treatment at Mission Smile Dental Clinic"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
