"use client";

import React from "react";
import { Star } from "lucide-react";

const REASONS = [
  {
    id: 1,
    title: "Comprehensive Dental Services",
    description:
      "Mission Smile offers a wide range of advance dental services in Kolkata, covering everything from routine check-ups to specialized treatments, ensuring that all your oral health needs are met under one roof.",
  },
  {
    id: 2,
    title: "Patient-Centric Approach",
    description:
      "Our dental clinic prioritizes patient comfort and satisfaction. The dedicated team at Mission Smile ensures a friendly and supportive environment, making each visit a positive and stress-free experience.",
  },
  {
    id: 3,
    title: "Highly Skilled and Specialized Team",
    description:
      "Our dental professionals are not only highly qualified but also specialize in various fields of dentistry. With a commitment to ongoing education, they stay abreast of the latest advancements in dental practices.",
  },
  {
    id: 4,
    title: "Personalized Treatment Plans",
    description:
      "Mission Smile takes pride in creating customized treatment plans for each patient. We believe in tailoring our approach to meet individual needs, ensuring the most effective and personalized care.",
  },
  {
    id: 5,
    title: "Transparent Communication",
    description:
      "Maintaining open and transparent communication is a cornerstone of our practice. We believe in keeping patients well-informed about their treatment options, procedures, and associated costs.",
  },
  {
    id: 6,
    title: "Emergency Dental Care",
    description:
      "Mission Smile understands that dental emergencies can happen at any time. With prompt and efficient emergency dental care services, we are always ready to address your urgent oral health needs.",
  },
  {
    id: 7,
    title: "Commitment to Infection Control",
    description:
      "Rigorous infection control measures are implemented to ensure a safe and hygienic environment for our patients. Sterilization protocols are followed meticulously to prevent cross-contamination.",
  },
  {
    id: 8,
    title: "Community Engagement and Education",
    description:
      "Beyond clinical services, Mission Smile actively engages with the community, conducting oral health awareness programs and educational initiatives to promote overall dental well-being.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="relative w-full bg-cover bg-center bg-no-repeat bg-fixed py-16 sm:py-20"
      style={{
        backgroundImage: "url('https://www.missionsmile.net/wp-content/uploads/2025/09/dental_clinic_img_1.webp')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        <h2 className="text-center text-2xl font-light tracking-tight text-white sm:text-3xl md:text-[34px]">
          Why Choose Mission Smile?
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {REASONS.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-4 rounded-xl border border-white/70 bg-black/25 p-5 backdrop-blur-[1px] sm:p-6"
            >
              {/* Blue Circular Star Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#29ABE2]">
                <Star className="h-8 w-8 fill-white text-white" />
              </div>

              {/* Text */}
              <div>
                <h3 className="text-lg font-medium leading-snug text-white sm:text-[19px]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] font-normal leading-relaxed text-gray-100">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
