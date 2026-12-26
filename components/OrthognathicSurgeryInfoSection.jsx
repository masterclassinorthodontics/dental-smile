import React from "react";

const DEFAULT_ORTHOGNATHIC = {
  heading: "Orthognathic Surgery in Kolkata at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What Is Orthognathic Surgery?",
      paragraphs: [
        "Orthognathic surgery corrects irregularities of the jaw bones that cannot be treated with braces alone. It helps align the jaws properly, improving chewing, speech, breathing, and facial appearance.",
      ],
    },
    {
      id: "who-needs",
      heading: "Who Needs Orthognathic Surgery?",
      intro: "This treatment is recommended for patients with:",
      bullets: [
        "Severe jaw misalignment",
        "Difficulty chewing or speaking",
        "Chronic jaw pain or TMJ issues",
        "Facial asymmetry",
        "Open bite, deep bite, or crossbite",
        "Sleep-related breathing problems caused by jaw position",
      ],
    },
    {
      id: "surgery-and-braces",
      heading: "Orthognathic Surgery & Braces",
      linkParagraph: {
        prefix: "Corrective Jaw Surgery (Orthognathic) is usually combined with ",
        linkText: "orthodontic treatment",
        href: "/dental-braces",
        suffix:
          ". Braces align the teeth before and after surgery to achieve stable, long-lasting results.",
      },
    },
    {
      id: "benefits",
      heading: "Benefits of Orthognathic Surgery",
      bullets: [
        "Corrects jaw and bite alignment",
        "Improves facial harmony and symmetry",
        "Enhances chewing and speech function",
        "Reduces jaw pain and strain",
        "Boosts confidence and quality of life",
      ],
    },
    {
      id: "why-choose",
      heading:
        "Why Choose Mission Smile Dental Centre for Jaw Alignment Surgery?",
      bullets: [
        "Experienced orthodontic and surgical coordination",
        "Advanced diagnostic imaging and planning",
        "Personalized treatment approach",
        "Focus on safety, comfort, and long-term results",
        "Supportive care throughout the treatment journey",
      ],
    },
  ],
};

export default function OrthognathicSurgeryInfoSection({
  data = DEFAULT_ORTHOGNATHIC,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-full px-2 sm:px-2">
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

              {section.linkParagraph && (
                <p className="text-[13.5px] leading-relaxed text-gray-800">
                  {section.linkParagraph.prefix}
                  <a
                    href={section.linkParagraph.href}
                    className="font-medium text-[#2ca7e0] transition-colors hover:underline"
                  >
                    {section.linkParagraph.linkText}
                  </a>
                  {section.linkParagraph.suffix}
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
