import React from "react";

const DEFAULT_ROOT_CANAL = {
  heading: "Pain-Relieving, Tooth-Saving Care at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is Root Canal Treatment?",
      paragraphs: [
        "Root canal treatment involves removing infected or inflamed pulp tissue from inside the tooth, disinfecting the root canals, and sealing them to prevent reinfection. RCT helps preserve the natural tooth.",
      ],
    },
    {
      id: "when-needed",
      heading: "When is Root Canal Treatment Needed?",
      intro: "Root canal treatment is recommended for:",
      bulletType: "arrow",
      bullets: [
        "Severe toothache or sensitivity",
        "Deep cavities reaching the pulp",
        "Dental abscess or infection",
        "Discoloured or damaged teeth",
        "Pain on biting or chewing",
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Root Canal Treatment (RCT)",
      bulletType: "check",
      bullets: [
        "Eliminates infection and pain",
        "Saves the natural tooth",
        "Restores normal chewing function",
        "Prevents spread of infection",
      ],
    },
    {
      id: "precision-care",
      heading: "Precision-Based Root Canal Care",
      paragraphs: [
        "At Mission Smile Dental Centre, root canal treatment is performed using digital X-rays, advanced precision instruments, and strict sterilisation protocols, ensuring accuracy, safety, and patient comfort.",
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Root Canal Treatment in Kolkata?",
      paragraphs: [
        "At Mission Smile Dental centre, we combine clinical expertise, modern endodontic techniques, and patient-centric care to deliver reliable, ethical, and painless root canal treatment (RCT).",
      ],
    },
  ],
};

export default function RootCanalInfoSection({
  data = DEFAULT_ROOT_CANAL,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Centered Main Heading */}
        <h2 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
          {data.heading}
        </h2>

        {/* Content Sections */}
        <div className="mt-10 space-y-6">
          {data.sections.map((section) => (
            <div key={section.id} className="space-y-2.5">
              <h3 className="text-xl font-semibold text-black sm:text-[24px]">
                {section.heading}
              </h3>

              {section.paragraphs &&
                section.paragraphs.map((text, idx) => (
                  <p
                    key={idx}
                    className="text-[13.5px] leading-relaxed text-gray-800"
                  >
                    {text}
                  </p>
                ))}

              {section.intro && (
                <p className="text-[13.5px] leading-relaxed text-gray-800">
                  {section.intro}
                </p>
              )}

              {section.bullets && (
                <ul className="space-y-2 pt-0.5 text-[13.5px] text-gray-800">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      {section.bulletType === "arrow" && (
                        <span
                          aria-hidden="true"
                          className="text-xs leading-5 text-gray-700"
                        >
                          &gt;
                        </span>
                      )}
                      {section.bulletType === "check" && (
                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-lg leading-none"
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
