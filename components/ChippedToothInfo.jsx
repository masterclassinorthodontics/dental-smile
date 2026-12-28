import React from "react";

const DEFAULT_CHIPPED_TOOTH = {
  heading:
    "Chipped Tooth Treatment in Kolkata – Mission Smile Dental Centre",
  sections: [
    {
      id: "causes",
      heading: "Causes of a Chipped Tooth",
      intro: "A tooth may chip due to:",
      bullets: [
        "Accidental injury or fall",
        "Biting hard foods or objects",
        "Tooth decay or weak enamel",
        "Teeth grinding (bruxism)",
        "Sports-related trauma",
      ],
    },
    {
      id: "treatment-options",
      heading: "Chipped Tooth Treatment Options",
      intro:
        "Our dentists offer personalized treatment depending on the severity of the chip:",
      bullets: [
        {
          label: "Dental bonding",
          description: "Quick and painless repair for minor chips",
        },
        {
          label: "Dental veneers",
          description: "Improves appearance and strength",
        },
        {
          label: "Dental crowns",
          description: "Protects and restores severely damaged teeth",
        },
        {
          label: "Root canal treatment",
          description: "If the tooth nerve is affected",
        },
      ],
    },
    {
      id: "why-treat-early",
      heading: "Why Treat a Chipped Tooth Early?",
      bullets: [
        "Prevents further damage or infection",
        "Restores natural tooth appearance",
        "Improves chewing and speech",
        "Protects tooth strength and function",
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile Dental Centre?",
      bullets: [
        "Experienced cosmetic and restorative dentists",
        "Modern dental technology",
        "Safe, hygienic, and patient-friendly environment",
        "Affordable and customized treatment plans",
        "Trusted dental clinic in Kolkata",
      ],
    },
    {
      id: "book-consultation",
      heading: "Book a Chipped Tooth Consultation",
      paragraphs: [
        {
          text: "If you have a broken or chipped tooth, don’t delay treatment. Visit Mission Smile Dental Centre for expert chipped tooth treatment in Kolkata and restore your smile with confidence.",
          bold: [
            "Mission Smile Dental Centre",
            "chipped tooth treatment in Kolkata",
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

export default function ChippedToothInfoSection({
  data = DEFAULT_CHIPPED_TOOTH,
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
              <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-[24px]">
                {section.heading}
              </h3>

              {section.intro && (
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14px]">
                  {section.intro}
                </p>
              )}

              {section.bullets && (
                <ul className="space-y-1.5 pt-0.5 text-[13.5px] text-gray-800 sm:text-[14px]">
                  {section.bullets.map((bullet) => {
                    const isObj = typeof bullet === "object";
                    const key = isObj ? bullet.label : bullet;

                    return (
                      <li key={key} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-xs leading-none text-[#1d2d5c]"
                        >
                          ★
                        </span>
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
