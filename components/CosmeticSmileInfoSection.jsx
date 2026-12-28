import React from "react";

const DEFAULT_SMILE_DESIGNING = {
  heading:
    "Personalised, Natural & Aesthetic Smile Transformations at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is Smile Designing?",
      paragraphs: [
        {
          text: "Smile designing is a customised cosmetic dental treatment that focuses on improving the shape, colour, alignment, and proportion of teeth in relation to facial features, lips, and gums. Each smile is uniquely planned to suit the individual's personality and expectations.",
          bold: ["shape, colour, alignment, and proportion of teeth"],
        },
      ],
    },
    {
      id: "treatments-included",
      heading: "Treatments Included in Smile Designing",
      intro: "Smile designing may involve one or more of the following:",
      bulletType: "star",
      bullets: [
        "Digital Smile Design (DSD)",
        "Tooth-coloured veneers and crowns",
        "Teeth whitening",
        "Clear aligners or orthodontic correction",
        "Gum contouring and reshaping",
        "Replacement of old or unaesthetic restorations",
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Smile Designing Treatment",
      bulletType: "star-check",
      bullets: [
        "Natural-looking aesthetic results",
        "Personalised treatment planning",
        "Improved confidence and facial harmony",
        "Minimally invasive, conservative approach",
        "Long-lasting and predictable outcomes",
      ],
    },
    {
      id: "digital-precision",
      heading: "Digital Precision at Mission Smile",
      paragraphs: [
        {
          text: "Smile designing at Mission Smile Dental Centre is planned using digital scans, smile simulations, and precision-guided workflows, allowing patients to visualise expected outcomes before treatment begins.",
          bold: [
            "digital scans, smile simulations, and precision-guided workflows",
          ],
        },
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Smile Designing in Kolkata?",
      paragraphs: [
        {
          text: "Our centre combines advanced aesthetic dentistry with experienced clinical judgment, ensuring smile transformations that are not only beautiful but also functionally stable and biologically sound.",
          bold: [
            "advanced aesthetic dentistry with experienced clinical judgment",
          ],
        },
        {
          text: "If you are looking for expert smile designing treatment in Kolkata, Mission Smile Dental Centre offers personalised, technology-driven care with attention to detail in step.",
          bold: ["expert smile designing treatment in Kolkata"],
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

export default function CosmeticSmileInfoSection({
  data = DEFAULT_SMILE_DESIGNING,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="px-6 sm:px-4">
        {/* Centered Main Heading */}
        <h2 className="mx-auto max-w-5xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
          {data.heading}
        </h2>

        {/* Content Sections */}
        <div className="mt-10 space-y-6">
          {data.sections.map((section) => (
            <div key={section.id} className="space-y-2.5">
              <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-[22px]">
                {section.heading}
              </h3>

              {section.paragraphs &&
                section.paragraphs.map((item, idx) => (
                  <p
                    key={idx}
                    className="text-[13.5px] leading-relaxed text-gray-800"
                  >
                    {renderBoldSegments(item.text, item.bold)}
                  </p>
                ))}

              {section.intro && (
                <p className="text-[13.5px] leading-relaxed text-gray-800">
                  {section.intro}
                </p>
              )}

              {section.bullets && (
                <ul className="space-y-1.5 pt-0.5 text-[13.5px] text-gray-800">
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
