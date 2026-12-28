import React from "react";

const DEFAULT_METAL_FREE_CROWNS = {
  heading:
    "Natural Looking, Strong & Aesthetic Crowns at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-are",
      heading: "What Are Metal-Free Crowns?",
      paragraphs: [
        {
          text: "Metal-free crowns are restorations made from high-strength ceramic or zirconia materials, without any metal core. They provide excellent translucency, precise fit, and natural colour matching—especially ideal for visible front and back teeth.",
          bold: ["high-strength ceramic or zirconia materials"],
        },
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Metal-Free Crowns",
      bulletType: "star-check",
      bullets: [
        "Natural tooth-like appearance",
        "No dark metal margins at the gum line",
        "High strength and durability",
        "Excellent gum compatibility",
        "Suitable for patients with metal sensitivity",
        "Long-lasting and stain-resistant",
      ],
    },
    {
      id: "applications",
      heading: "Applications of Metal-Free Crowns",
      intro: "Metal-free crowns are commonly used for:",
      bulletType: "star",
      bullets: [
        "Restoring fractured or heavily filled teeth",
        "Post-root canal tooth restoration",
        "Aesthetic correction of discoloured teeth",
        "Smile makeover treatments",
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Metal-Free Crowns in Kolkata?",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, metal-free crowns are planned using digital precision, customised shade selection, and meticulous clinical execution. Our focus is on achieving restorations that are functionally strong, biologically safe, and aesthetically indistinguishable from natural teeth.",
          bold: ["digital precision"],
        },
        {
          text: "If you are looking for high-quality metal-free crowns in Kolkata, Mission Smile Dental Centre offers expertise-driven care with predictable, long-term results.",
          bold: ["high-quality metal-free crowns in Kolkata"],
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

export default function MetalFreeDentalInfoSection({
  data = DEFAULT_METAL_FREE_CROWNS,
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
              <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-[22px]">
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
