"use client";

import React from "react";
import Link from "next/link";

const SERVICES = [
  {
    id: 1,
    title: "Invisible Braces",
    icon: "https://www.missionsmile.net/wp-content/uploads/2026/07/best-dental-clinics-kolkata.png",
    href: "/orthodontics/invisible-braces",
  },
  {
    id: 2,
    title: "Orthodontic Treatment",
    icon: "https://www.missionsmile.net/wp-content/uploads/2026/07/dental-clinics-kolkata.png",
    href: "/orthodontics",
  },
  {
    id: 3,
    title: "Clear Aligner & Invisalign",
    icon: "https://www.missionsmile.net/wp-content/uploads/2026/07/dental-clinic-at-kolkata.png",
    href: "/orthodontics/invisalign",
  },
  {
    id: 4,
    title: "Dental Implants & Gum Surgery",
    icon: "https://www.missionsmile.net/wp-content/uploads/2026/07/kolkata-dental-clinic.png",
    href: "/implants",
  },
  {
    id: 5,
    title: "Child & Senior Adult Dental Care",
    icon: "https://www.missionsmile.net/wp-content/uploads/2026/07/kolkata-best-dental-clinic.png",
    href: "/services/child-senior-care",
  },
  {
    id: 6,
    title: "Root Canal Treatment & Dental Crowns",
    icon: "https://www.missionsmile.net/wp-content/uploads/2026/07/dental-x-ray-clinic-in-kolkata.png",
    href: "/services/root-canal",
  },
];

export default function ServicesAndAbout() {
  return (
    <section className="w-full bg-white">
      {/* 6-Column Services Strip */}
      <div className="w-full border-b border-gray-200 bg-[#f5f5f5]">
        <div className="mx-auto grid w-full grid-cols-3 divide-x divide-y divide-gray-200 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
          {SERVICES.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="group flex flex-col items-center justify-start px-4 py-7 text-center transition-colors hover:bg-white"
            >
              <img
                src={service.icon}
                alt={service.title}
                className="mb-3 h-16 w-16 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="text-[18px] font-normal leading-snug text-gray-900">
                {service.title}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Centered Section Heading */}
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-14 text-center sm:px-10">
        <h2 className="text-2xl font-light tracking-tight text-gray-800 sm:text-3xl md:text-[36px]">
          Mission Smile &ndash; Advanced Dental Care in Kolkata
        </h2>
      </div>

      {/* 2-Column Image + Content Section */}
      <div className="mx-auto max-w-7xl px-6 pb-16 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: Image */}
          <div className="w-full overflow-hidden rounded-sm">
            <img
              src="/images/dental-clinic-in-kolkata.webp"
              alt="Mission Smile Dental Clinic in Kolkata"
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Right: Title & Description */}
          <div className="w-full text-left">
            <h3 className="text-xl font-medium leading-snug text-gray-900 sm:text-2xl">
              Mission Smile Dental Clinic is a brand of Mission MS Smile
            </h3>
            <p className="mt-4 text-[15px] font-normal leading-relaxed text-gray-900">
              Welcome to Mission Smile Dental Clinic, your trusted dental clinic
              in Kolkata, where a healthy, beautiful smile awaits you. We are
              armed with qualified and experienced team offering seamless oral
              healthcare solutions to our patients. We are dedicated to
              providing top-quality dental treatment at an affordable cost in
              Kolkata. Our team of specialists ensures that each time you visit
              our top-rated dental clinic, you feel comfortable and elated with
              the results. We strive hard to surpass your expectations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
