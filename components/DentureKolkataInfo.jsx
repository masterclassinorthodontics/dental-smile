import React from "react";

const DEFAULT_DENTURES = {
  heading:
    "Comfortable, Natural Looking Tooth Replacement at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-are",
      heading: "What Are Dentures?",
      paragraphs: [
        {
          text: "Dentures are removable dental prostheses used to replace missing teeth and surrounding tissues. They help restore speech, facial support, and the ability to eat comfortably when multiple teeth are lost.",
        },
      ],
    },
    {
      id: "types",
      heading: "Types of Dentures We Offer",
      bulletType: "arrow",
      bullets: [
        {
          label: "Complete Dentures",
          description: "for patients missing all teeth in one or both jaws",
        },
        {
          label: "Partial Dentures/ Cast Partial Dentures",
          description: "for patients with some natural teeth remaining",
        },
        {
          label: "Flexible Dentures",
          description: "lightweight and comfortable alternatives",
        },
        {
          label: "Implant-Supported Dentures",
          description: "enhanced stability and function",
        },
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Dentures",
      bulletType: "check",
      bullets: [
        "Restores chewing and speech",
        "Improves facial profile and smile aesthetics",
        "Cost-effective tooth replacement solution",
        "Custom-made for comfort and fit",
        "Non-invasive and removable",
      ],
    },
    {
      id: "precision-care",
      heading: "Precision-Based Denture Care",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, dentures are planned using accurate impressions, bite analysis, and careful aesthetic evaluation to ensure optimal fit, comfort, and long-term usability.",
          bold: [
            "accurate impressions, bite analysis, and careful aesthetic evaluation",
          ],
        },
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Dentures in Kolkata?",
      paragraphs: [
        {
          text: "Our centre combines clinical experience, ethical treatment planning, and patient-centric care to deliver dentures that are functional, comfortable, and natural-looking.",
          bold: [
            "clinical experience, ethical treatment planning, and patient-centric care",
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

export default function DentureKolkataInfoSection({ data = DEFAULT_DENTURES }) {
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

              {section.bullets && (
                <ul className="space-y-1.5 pt-0.5 text-[13.5px] text-gray-800 sm:text-[14px]">
                  {section.bullets.map((bullet) => {
                    const isObj = typeof bullet === "object";
                    const key = isObj ? bullet.label : bullet;

                    return (
                      <li key={key} className="flex items-start gap-2.5">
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
                            className="mt-0.5 text-sm leading-none"
                          >
                            ✅
                          </span>
                        )}
                        {isObj ? (
                          <span>
                            <strong className="font-semibold text-gray-900">
                              {bullet.label}
                            </strong>{" "}
                            – {bullet.description}
                          </span>
                        ) : (
                          <span>{bullet}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
