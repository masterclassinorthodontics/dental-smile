import React from "react";

const DEFAULT_SINGLE_IMPLANT = {
  heading:
    "Permanent, Natural-Looking Tooth Replacement at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is a Single Dental Implant?",
      paragraphs: [
        {
          text: "A single dental implant consists of a titanium implant placed absolutely painlessly in the jawbone, topped with a custom-made crown. It replaces both the root and crown of a missing tooth—without affecting adjacent healthy teeth.",
          bold: ["titanium implant placed absolutely painlessly in the jawbone"],
        },
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Single Dental Implant",
      hasCheckIcon: true,
      bullets: [
        "Permanent and fixed tooth replacement",
        "Preserves jawbone and facial structure",
        "No damage to neighbouring teeth",
        "Natural appearance and chewing ability",
        "Long-lasting and highly durable solution",
      ],
    },
    {
      id: "suitable-candidate",
      heading: "Who is a Suitable Candidate for a Single Dental Implant?",
      intro: "Single dental implants are ideal for patients who:",
      bullets: [
        "Have lost one tooth due to decay, trauma, or extraction",
        "Have healthy gums and adequate bone support",
        "Want a fixed alternative to bridges or removable options",
      ],
    },
    {
      id: "precision-care",
      heading: "Precision Implant Care at Mission Smile",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, single dental implants are planned using digital scans, 3D imaging, and guided implant protocols to ensure accurate placement, safety, and predictable results.",
          bold: ["digital scans, 3D imaging, and guided implant protocols"],
        },
      ],
    },
    {
      id: "why-choose",
      heading:
        "Why Choose Mission Smile for Single Dental Implant in Kolkata?",
      paragraphs: [
        {
          text: "Our centre combines experienced implant expertise, advanced technology, and ethical treatment planning to deliver implants that are functionally strong, biologically stable, and aesthetically natural.",
          bold: [
            "experienced implant expertise, advanced technology, and ethical treatment planning",
          ],
        },
      ],
    },
  ],
};

function renderBoldSegments(text, segments = []) {
  if (!segments.length) return text;
  const escaped = segments.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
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

export default function SingleDentalImplantInfoSection({
  data = DEFAULT_SINGLE_IMPLANT,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto  px-6 sm:px-4">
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
                      {section.hasCheckIcon && (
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
