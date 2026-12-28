import React from "react";

const DEFAULT_INLAYS_AND_ONLAYS = {
  heading:
    "Conservative, Strong & Long Lasting Tooth Restorations at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-are",
      heading: "What Are Inlays and Onlays?",
      intro: {
        text: "Inlays and onlays are custom-made restorations fabricated from high-strength ceramic or zirconia materials and bonded precisely to the tooth.",
        bold: ["Inlays and onlays"],
      },
      bulletType: "star",
      bullets: [
        {
          label: "Inlays",
          text: "restore damage within the cusps of a tooth",
        },
        {
          label: "Onlays",
          text: "extend over one or more cusps, offering added strength",
        },
      ],
      closing:
        "They are ideal when a filling is insufficient but a crown is unnecessary.",
    },
    {
      id: "benefits",
      heading: "Benefits of Inlays and Onlays",
      bulletType: "star-check",
      bullets: [
        "Preserve more natural tooth structure",
        "Superior strength compared to fillings",
        "Excellent fit and durability",
        "Natural, tooth-coloured aesthetics",
        "Reduced risk of fracture in weakened teeth",
        "Long-lasting and stain-resistant",
      ],
    },
    {
      id: "when-recommended",
      heading: "When Are Inlays and Onlays Recommended?",
      bulletType: "star",
      bullets: [
        "Moderately decayed or fractured teeth",
        "Large or failing fillings",
        "Post-root canal restorations (select cases)",
        "Patients seeking conservative, aesthetic solutions",
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Inlays and Onlays in Kolkata?",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, inlays and onlays are designed using digital scans and precision-guided workflows to ensure accurate fit, strong bonding, and predictable outcomes. Our approach prioritises biological preservation, functional longevity, and aesthetics.",
          bold: [
            "digital scans and precision-guided workflows",
            "biological preservation, functional longevity, and aesthetics",
          ],
        },
        {
          text: "If you are looking for high-quality dental inlays and onlays in Kolkata, Mission Smile Dental Centre offers expertise-driven, minimally invasive restorative care.",
          bold: ["high-quality dental inlays and onlays in Kolkata"],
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

export default function OnlayInlayInfoSection({
  data = DEFAULT_INLAYS_AND_ONLAYS,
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

              {section.intro && (
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14px]">
                  {renderBoldSegments(section.intro.text, section.intro.bold)}
                </p>
              )}

              {section.bullets && (
                <ul className="space-y-1.5 pt-0.5 text-[13.5px] text-gray-800 sm:text-[14px]">
                  {section.bullets.map((bullet) => {
                    const isObj = typeof bullet === "object";
                    const key = isObj ? bullet.label : bullet;

                    return (
                      <li key={key} className="flex items-start gap-2">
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
                        {isObj ? (
                          <span>
                            <strong className="font-semibold text-gray-900">
                              {bullet.label}
                            </strong>{" "}
                            {bullet.text}
                          </span>
                        ) : (
                          <span>{bullet}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}

              {section.closing && (
                <p className="pt-0.5 text-[13.5px] leading-relaxed text-gray-800 sm:text-[14px]">
                  {section.closing}
                </p>
              )}

              {section.paragraphs &&
                section.paragraphs.map((item, idx) => (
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
    </section>
  );
}
