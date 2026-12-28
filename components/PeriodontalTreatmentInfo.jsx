import React from "react";

const DEFAULT_PERIODONTAL_TREATMENT = {
  heading:
    "Advanced Gum Care for Healthy Teeth at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is Periodontal Treatment?",
      paragraphs: [
        {
          text: "Periodontal treatment focuses on managing gum disease (gingivitis and periodontitis) caused by bacterial infection and plaque accumulation. If left untreated, gum disease can lead to gum recession, bone loss, tooth mobility, and tooth loss.",
          bold: ["gum disease (gingivitis and periodontitis)"],
        },
      ],
    },
    {
      id: "services",
      heading: "Our Periodontal & Gum Surgery Services",
      intro: "Depending on the severity of the condition, treatment may include:",
      bulletType: "star",
      bullets: [
        "Professional deep cleaning (scaling and root planing)",
        "Management of bleeding and inflamed gums",
        "Gum flap surgery for advanced periodontal disease",
        "Treatment of gum recession",
        "Crown lengthening procedures",
        "Maintenance therapy to prevent recurrence",
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Periodontal Care",
      bulletType: "star-check",
      bullets: [
        "Stops progression of gum disease",
        "Reduces bleeding, swelling, and bad breath",
        "Preserves natural teeth and jawbone",
        "Improves gum health and smile aesthetics",
        "Supports long-term dental and implant success",
      ],
    },
    {
      id: "precision-care",
      heading: "Precision-Based Gum Care",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, periodontal treatment is supported by accurate diagnosis, digital imaging, and evidence-based protocols, ensuring effective care with maximum comfort and safety.",
          bold: [
            "accurate diagnosis, digital imaging, and evidence-based protocols",
          ],
        },
      ],
    },
    {
      id: "why-choose",
      heading:
        "Why Choose Mission Smile for Periodontal Treatment in Kolkata?",
      paragraphs: [
        {
          text: "Our centre combines clinical expertise, modern techniques, and patient-centric care to deliver reliable periodontal solutions focused on long-term gum health and tooth preservation.",
          bold: [
            "clinical expertise, modern techniques, and patient-centric care",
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

export default function PeriodontalTreatmentInfoSection({
  data = DEFAULT_PERIODONTAL_TREATMENT,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="px-6 sm:px-4">
        {/* Centered Main Heading */}
        <h2 className="mx-auto max-w-4xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
          {data.heading}
        </h2>

        {/* Content Sections */}
        <div className="mt-10 space-y-6">
          {data.sections.map((section) => (
            <div key={section.id} className="space-y-2.5">
              <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-[24px]">
                {section.heading}
              </h3>

              {section.paragraphs &&
                section.paragraphs.map((item, idx) => (
                  <p
                    key={idx}
                    className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14px]"
                  >
                    {renderBoldSegments(item.text, item.bold)}
                  </p>
                ))}

              {section.intro && (
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14px]">
                  {section.intro}
                </p>
              )}

              {section.bullets && (
                <ul className="space-y-1.5 pt-0.5 text-[13.5px] text-gray-800 sm:text-[14px]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-xs leading-none text-[#1d2d5c]"
                      >
                        ★
                      </span>
                      {section.bulletType === "star-check" && (
                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-xs leading-none"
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
          ))}
        </div>
      </div>
    </section>
  );
}
