import React from "react";

const DEFAULT_TOOTH_DECAY = {
  heading:
    "Early Diagnosis, Gentle Care & Long Lasting Solutions at Mission Smile Dental Centre",
  sections: [
    {
      id: "causes",
      heading: "What Causes Cavities and Tooth Decay?",
      paragraphs: [
        {
          text: "Tooth decay occurs when plaque-forming bacteria produce acids that weaken tooth enamel. If left untreated, cavities can progress to pain, infection, and tooth loss. Early treatment helps prevent complex procedures at a later time.",
        },
      ],
    },
    {
      id: "options",
      heading: "Our Cavity Treatment Options",
      intro: "Based on the extent of decay, treatment may include:",
      bulletType: "arrow",
      bullets: [
        "Tooth-coloured fillings",
        "Inlays and onlays for moderate decay",
        "Root canal treatment for deep infection",
        "Crowns for structurally weakened teeth",
        "Preventive fluoride therapy and sealants",
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Early Cavity Treatment",
      bulletType: "check",
      bullets: [
        "Preserves natural tooth structure",
        "Relieves pain and sensitivity",
        "Prevents infection and tooth loss",
        "Minimally invasive and comfortable care",
        "Long-lasting, aesthetic restorations",
      ],
    },
    {
      id: "digital-care",
      heading: "Digital & Precision Based Care",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, cavities are diagnosed using digital X-rays and precision-guided planning, ensuring accurate treatment with maximum comfort and safety.",
          bold: ["digital X-rays and precision-guided planning"],
        },
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Tooth Decay Treatment in Kolkata?",
      paragraphs: [
        {
          text: "Our centre combines experienced clinicians, advanced technology, and patient-centric care to deliver reliable, ethical, and predictable dental treatment.",
          bold: [
            "experienced clinicians, advanced technology, and patient-centric care",
          ],
        },
        {
          text: "If you are looking for trusted cavity and tooth decay treatment in Kolkata, Mission Smile Dental Centre offers timely care focused on comfort, preservation, and long-term oral health.",
          bold: ["trusted cavity and tooth decay treatment in Kolkata"],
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

export default function CavityToothDecayInfoSection({
  data = DEFAULT_TOOTH_DECAY,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Centered Main Heading */}
        <h2 className="mx-auto max-w-5xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
          {data.heading}
        </h2>

        {/* Content Sections */}
        <div className="mt-10 space-y-10 sm:space-y-12">
          {data.sections.map((section) => (
            <div key={section.id} className="space-y-3">
              {/* Centered Navy Subheading */}
              <h3 className="text-center text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
                {section.heading}
              </h3>

              {/* Left-Aligned Content */}
              <div className="space-y-2.5 pt-1 text-[14px] leading-relaxed text-gray-800 sm:text-[15px]">
                {section.intro && <p>{section.intro}</p>}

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
