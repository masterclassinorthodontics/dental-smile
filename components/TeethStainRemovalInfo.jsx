import React from "react";

const DEFAULT_TEETH_STAIN_REMOVAL = {
  sections: [
    {
      id: "causes",
      heading: "What Causes Teeth Stains?",
      intro: "Teeth stains commonly result from:",
      bulletType: "arrow",
      bullets: [
        "Tea, coffee, red wine, and tobacco use",
        "Poor oral hygiene and plaque buildup",
        "Age-related enamel wear",
        "Certain medications and fluorosis",
      ],
      closing:
        "Professional treatment is the most effective way to remove stubborn stains that brushing cannot.",
    },
    {
      id: "options",
      heading: "Our Teeth Stain Removal Options",
      intro:
        "Depending on the type and severity of staining, treatment may include:",
      bulletType: "arrow",
      bullets: [
        "Professional scaling and polishing",
        "Advanced teeth whitening procedures",
        "Internal bleaching for non-vital teeth",
        "Aesthetic restorations for deep intrinsic stains",
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Professional Stain Removal",
      bulletType: "check",
      bullets: [
        "Noticeably brighter and cleaner teeth",
        "Safe for enamel and gums",
        "Immediate and long-lasting results",
        "Boosts smile confidence",
        "Performed under expert supervision",
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Stain Removal in Kolkata?",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, stain removal treatments are carried out using clinically approved techniques and modern equipment, ensuring effective results with complete safety and comfort.",
          bold: ["clinically approved techniques and modern equipment"],
        },
        {
          text: "If you are looking for teeth stain removal treatment in Kolkata, Mission Smile Dental Centre offers reliable, ethical, and aesthetic solutions for a healthier, brighter smile.",
          bold: ["teeth stain removal treatment in Kolkata"],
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

export default function TeethStainRemovalInfoSection({
  data = DEFAULT_TEETH_STAIN_REMOVAL,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="space-y-10 sm:space-y-12">
          {data.sections.map((section) => (
            <div key={section.id} className="space-y-3">
              {/* Centered Navy Heading */}
              <h2 className="text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
                {section.heading}
              </h2>

              {/* Left-Aligned Content */}
              <div className="space-y-2.5 pt-1 text-[14px] leading-relaxed text-gray-800 sm:text-[15px]">
                {section.intro && <p>{section.intro}</p>}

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

                {section.closing && <p className="pt-1">{section.closing}</p>}

                {section.paragraphs &&
                  section.paragraphs.map((item, idx) => (
                    <p key={idx}>
                      {renderBoldSegments(item.text, item.bold)}
                    </p>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
