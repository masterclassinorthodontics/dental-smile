import React from "react";

const DEFAULT_TOOTH_BLEACHING = {
  heading:
    "Safe, Professional Teeth Whitening at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is Tooth Bleaching?",
      paragraphs: [
        {
          text: "Tooth bleaching is a cosmetic dental procedure that uses clinically approved whitening agents to reduce intrinsic and extrinsic stains, restoring a brighter and more youthful smile under expert supervision.",
          bold: ["clinically approved whitening agents"],
        },
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Professional Tooth Bleaching",
      bulletType: "check",
      bullets: [
        "Noticeably whiter teeth in a short time",
        "Safe for teeth and gums",
        "Even, natural-looking shade improvement",
        "Long-lasting results with proper care",
        "Boosts smile confidence",
      ],
    },
    {
      id: "suitable-for",
      heading: "Who is Tooth Bleaching Suitable For?",
      intro: "Tooth bleaching is ideal for individuals with:",
      bulletType: "arrow",
      bullets: [
        "Yellow or stained teeth",
        "Discolouration due to tea, coffee, smoking, or ageing",
        "Healthy teeth and gums seeking aesthetic enhancement",
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Tooth Bleaching in Kolkata?",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, tooth bleaching is performed using evidence-based protocols and modern equipment, ensuring effective whitening with comfort, safety, and predictable outcomes.",
          bold: ["evidence-based protocols and modern equipment"],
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

export default function ToothBleachInfoSection({
  data = DEFAULT_TOOTH_BLEACHING,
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
                          className="mt-0.5 text-sm leading-none"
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
