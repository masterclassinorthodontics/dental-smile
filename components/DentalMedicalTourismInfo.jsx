import React from "react";

const DEFAULT_DENTAL_TOURISM = {
  heading: "Dental Tourism at Mission Smile Dental Centre, Kolkata",
  tagline: "World-Class Dental Care. Exceptional Value. Trusted Expertise.",
  introParagraphs: [
    {
      text: "Mission Smile Dental Centre, Kolkata, is a leading destination for international patients seeking high-quality, affordable dental care in India. We combine advanced dental technology, experienced specialists, and personalized patient care—making your dental journey safe, comfortable, and rewarding.",
      bold: [
        "international patients seeking high-quality, affordable dental care in India",
      ],
    },
    {
      text: "With thousands of successful treatments and a strong reputation across India, Mission Smile is proud to welcome patients from around the world to experience dentistry that meets international standards at a fraction of global costs.",
      bold: ["international standards at a fraction of global costs"],
    },
  ],
  whyChooseHeading: "Why Choose Mission Smile for Dental Tourism?",
  pillars: [
    {
      id: "international-care",
      heading: "International-Standard Dental Care",
      paragraphs: [
        {
          text: "Our clinics are equipped with state-of-the-art technology, modern treatment rooms, and strict sterilization protocols that follow global safety guidelines.",
          bold: ["state-of-the-art technology"],
        },
      ],
    },
    {
      id: "experienced-dentists",
      heading: "Experienced & Trusted Dentists",
      paragraphs: [
        {
          text: "Our team includes highly qualified specialists trained in India and abroad, with extensive experience in treating international patients.",
          bold: ["highly qualified specialists"],
        },
      ],
    },
    {
      id: "affordable-treatment",
      heading: "Affordable Treatment Without Compromise",
      paragraphs: [
        {
          text: "Patients can save  quite a lot compared to dental treatment costs in the USA, UK, Australia, and Europe—without sacrificing quality or safety.Comprehensive Dental Solutions from routine procedures to complex smile makeovers, all treatments are provided under one roof.We focus on clear communication, ethical treatment planning, and compassionate care—so you feel confident every step of the way.",
          bold: ["quite a lot"],
        },
      ],
    },
  ],
};

function renderBoldSegments(text, segments = []) {
  if (!segments.length) return text;
  const escaped = segments.map((s) =>
    s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const regex = new RegExp(`(${escaped.join("|")})`, "g");
  return text.split(regex).map((part, i) =>
    segments.includes(part) ? (
      <strong key={i} className="font-semibold text-gray-900">
        {part}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

export default function DentalTourismInfoSection({
  data = DEFAULT_DENTAL_TOURISM,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="px-6 sm:px-4">
        {/* Centered Main Heading */}
        <h2 className="max-w-5xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
          {data.heading}
        </h2>

        {/* Intro Block */}
        <div className="mt-8 space-y-3 text-[13.5px] leading-relaxed text-gray-800 sm:text-[14px]">
          {data.tagline && (
            <p className="font-semibold text-gray-900">{data.tagline}</p>
          )}

          {data.introParagraphs?.map((item, idx) => (
            <p key={idx}>{renderBoldSegments(item.text, item.bold)}</p>
          ))}
        </div>

        {/* Why Choose Section */}
        <div className="mt-8 space-y-6">
          <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-[24px]">
            {data.whyChooseHeading}
          </h3>

          <div className="space-y-8">
            {data.pillars.map((pillar) => (
              <div key={pillar.id} className="space-y-3">
                <h4 className="text-center text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
                  {pillar.heading}
                </h4>

                {pillar.paragraphs?.map((item, idx) => (
                  <p
                    key={idx}
                    className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14px]"
                  >
                    {renderBoldSegments(item.text, item.bold)}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
