import React from "react";

const DEFAULT_PROSTHODONTICS = {
  heading:
    "Advanced Tooth Replacement & Rehabilitation at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is Prosthodontics?",
      paragraphs: [
        {
          text: "Prosthodontics is a specialised branch of dentistry dedicated to the replacement and rehabilitation of missing or worn teeth using crowns, bridges, dentures, and implant supported prostheses. Treatment is tailored to restore chewing efficiency, speech, facial support, and smile aesthetics.",
        },
      ],
    },
    {
      id: "services",
      heading: "Prosthodontic Services We Offer",
      bulletType: "arrow",
      bullets: [
        "Crowns and bridges",
        "Metal-free and zirconia restorations",
        "Complete and partial dentures",
        "Implant-supported prostheses",
        "Full-mouth rehabilitation",
        "Replacement of old or failing restorations",
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Prosthodontic Treatment",
      bulletType: "check",
      bullets: [
        "Restores function and bite stability",
        "Improves facial profile and smile aesthetics",
        "Enhances comfort and chewing ability",
        "Long-lasting, customised restorations",
        "Improves overall oral health and confidence",
      ],
    },
    {
      id: "precision-driven",
      heading: "Precision Driven Prosthodontics",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, prosthodontic treatments are planned using digital scans, accurate bite analysis, and meticulous aesthetic planning, ensuring restorations that are biologically sound and functionally durable.",
          bold: [
            "digital scans, accurate bite analysis, and meticulous aesthetic planning",
          ],
        },
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Prosthodontics in Kolkata?",
      paragraphs: [
        {
          text: "Our centre combines clinical expertise, modern technology, and ethical treatment planning to deliver prosthodontic solutions that are personalised, predictable, and long-lasting.",
          bold: [
            "clinical expertise, modern technology, and ethical treatment planning",
          ],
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

export default function ProsthodonticsInfoSection({
  data = DEFAULT_PROSTHODONTICS,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        {/* Centered Main Heading */}
        <h2 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
          {data.heading}
        </h2>

        {/* Content Sections */}
        <div className="mt-10 space-y-10 sm:space-y-12">
          {data.sections.map((section) => (
            <div key={section.id} className="space-y-3">
              <h3 className="text-center text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
                {section.heading}
              </h3>

              <div className="space-y-2.5 pt-1 text-[14px] leading-relaxed text-gray-800 sm:text-[15px]">
                {section.paragraphs &&
                  section.paragraphs.map((item, idx) => (
                    <p key={idx}>
                      {renderBoldSegments(item.text, item.bold)}
                    </p>
                  ))}

                {section.bullets && (
                  <ul className="space-y-2 pt-0.5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        {section.bulletType === "arrow" && (
                          <span
                            aria-hidden="true"
                            className="text-xs leading-6 text-gray-800"
                          >
                            &gt;
                          </span>
                        )}
                        {section.bulletType === "check" && (
                          <span
                            aria-hidden="true"
                            className="mt-1 text-sm leading-none"
                          >
                            ✅
                          </span>
                        )}
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
