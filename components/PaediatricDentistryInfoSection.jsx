import React from "react";

const DEFAULT_PAEDIATRIC_DENTISTRY = {
  heading:
    "Gentle, Preventive & Child-Friendly Dentistry at Mission Smile Dental Centre",
  sections: [
    {
      id: "comprehensive-care",
      heading: "Comprehensive Dental Care for Children",
      intro:
        "Our paediatric dental services are designed to support healthy oral development at every stage of childhood, including:",
      bulletType: "arrow",
      bullets: [
        "Preventive dental check-ups and cleanings",
        "Fluoride applications and pit & fissure sealants",
        "Tooth-coloured fillings for milk teeth",
        "Early orthodontic assessment and guidance",
        "Management of dental caries and trauma",
        "Habit correction (thumb sucking, mouth breathing)",
      ],
    },
    {
      id: "early-care",
      heading: "Why Early Paediatric Dental Care Matters",
      paragraphs: [
        {
          text: "Early dental visits help prevent cavities, guide proper jaw and tooth development, and instil lifelong oral hygiene habits. Regular paediatric dental care significantly reduces the risk of complex dental problems in the future.",
        },
      ],
    },
    {
      id: "child-friendly-approach",
      heading: "Child-Friendly & Anxiety-Free Approach",
      paragraphs: [
        {
          text: "Our team is trained to manage children with patience and empathy, ensuring gentle treatment, clear communication, and stress-free visits. We prioritise comfort, safety, and trust—especially for anxious or young patients visiting a dental clinic for the first time .",
          bold: [
            "gentle treatment, clear communication, and stress-free visits",
          ],
        },
      ],
    },
    {
      id: "why-choose",
      heading:
        "Why Choose Mission Smile for Paediatric Dentistry in Kolkata?",
      bulletType: "check",
      bullets: [
        "Experienced paediatric dental care team",
        "Child-centric treatment protocols",
        "Emphasis on prevention and education",
        "Safe, hygienic, and welcoming environment",
      ],
      closing: {
        text: "If you are looking for trusted paediatric dental care in Kolkata, Mission Smile Dental Centre offers comprehensive, safe and precision guided dentistry tailored exclusively for children.",
        bold: ["trusted paediatric dental care in Kolkata"],
      },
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

export default function PaediatricDentistryInfoSection({
  data = DEFAULT_PAEDIATRIC_DENTISTRY,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Centered Main Heading */}
        <h2 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
          {data.heading}
        </h2>

        {/* Content Sections */}
        <div className="mt-10 space-y-10 sm:space-y-12">
          {data.sections.map((section) => (
            <div key={section.id} className="space-y-4">
              <h3 className="text-center text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
                {section.heading}
              </h3>

              {section.intro && (
                <p className="text-[14px] leading-relaxed text-gray-800 sm:text-[15px]">
                  {section.intro}
                </p>
              )}

              {section.paragraphs &&
                section.paragraphs.map((item, idx) => (
                  <p
                    key={idx}
                    className="text-[14px] leading-relaxed text-gray-800 sm:text-[15px]"
                  >
                    {renderBoldSegments(item.text, item.bold)}
                  </p>
                ))}

              {section.bullets && (
                <ul className="space-y-2.5 pt-0.5 text-[14px] text-gray-800 sm:text-[15px]">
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

              {section.closing && (
                <p className="pt-1 text-[14px] leading-relaxed text-gray-800 sm:text-[15px]">
                  {renderBoldSegments(section.closing.text, section.closing.bold)}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
