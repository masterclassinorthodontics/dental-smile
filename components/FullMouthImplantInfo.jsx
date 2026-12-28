import React from "react";

const DEFAULT_FULL_MOUTH_IMPLANTS = {
  heading: "Full Mouth Dental Implants at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-are",
      heading: "What Are Full Mouth Dental Implants?",
      paragraphs: [
        {
          text: "Full mouth dental implants replace an entire arch of missing teeth using strategically placed implants in the jawbone. These implants support fixed teeth that look, feel, and function like natural teeth.",
        },
        {
          text: "Unlike removable dentures, full mouth implants are stable, comfortable, and designed to last for many years.",
        },
      ],
    },
    {
      id: "candidate",
      heading: "Who Is a Candidate for Full Mouth Implants?",
      intro: "Full mouth implants are ideal for patients who:",
      bullets: [
        "Have lost all or most of their teeth",
        "Struggle with loose or uncomfortable dentures",
        "Have severe tooth decay or gum disease",
        "Want a permanent and natural-looking solution",
        "Are in good general health with sufficient bone (or suitable for bone grafting)",
      ],
    },
    {
      id: "types",
      heading: "Types of Full Mouth Implant Solutions",
      intro:
        "At Mission Smile Dental Centre, we offer customized implant options, including:",
      bullets: [
        { text: "All-on-4 / All-on-6 dental implants", bold: true },
        { text: "Implant-supported fixed bridges", bold: true },
        { text: "Implant-supported dentures", bold: true },
      ],
      closing:
        "Our specialists recommend the best option based on your oral condition and lifestyle.",
    },
    {
      id: "benefits",
      heading: "Benefits of Full Mouth Dental Implants",
      bullets: [
        "Restores full chewing and speaking ability",
        "Looks and feels like natural teeth",
        "Prevents jawbone loss and facial sagging",
        "More comfortable and stable than dentures",
        "Improves confidence and quality of life",
        "Long-term, durable tooth replacement",
      ],
    },
    {
      id: "procedure",
      heading: "The Full Mouth Implant Procedure",
      steps: [
        {
          label: "Consultation & Digital Evaluation",
          description: "3D scans and treatment planning",
        },
        {
          label: "Implant Placement",
          description: "Precise and safe surgical procedure",
        },
        {
          label: "Healing Phase",
          description: "Implants fuse with the jawbone",
        },
        {
          label: "Final Teeth Placement",
          description: "Fixed, natural-looking prosthetic teeth",
        },
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile Dental Centre?",
      bullets: [
        "Experienced implantologists and dental specialists",
        "Advanced technology and digital planning",
        "High standards of safety and hygiene",
        "Personalized treatment plans",
        "Affordable full mouth implant solutions",
      ],
    },
    {
      id: "book-consultation",
      heading: "Book Your Full Mouth Implant Consultation",
      paragraphs: [
        {
          text: "If you are looking for a permanent solution to missing teeth, trust Mission Smile Dental Centre for expert full mouth dental implant treatment. Book your consultation today and take the first step toward a healthy, confident smile.",
          bold: [
            "Mission Smile Dental Centre",
            "full mouth dental implant treatment",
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

export default function FullMouthImplantInfoSection({
  data = DEFAULT_FULL_MOUTH_IMPLANTS,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto px-6 sm:px-4">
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
                  {section.bullets.map((bullet) => {
                    const isObj = typeof bullet === "object";
                    const text = isObj ? bullet.text : bullet;
                    const isBold = isObj && bullet.bold;

                    return (
                      <li key={text} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 text-xs leading-none text-[#1d2d5c]"
                        >
                          ★
                        </span>
                        <span
                          className={
                            isBold ? "font-semibold text-gray-900" : ""
                          }
                        >
                          {text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}

              {section.steps && (
                <ul className="space-y-1.5 pt-0.5 text-[13.5px] leading-relaxed text-gray-800">
                  {section.steps.map((step) => (
                    <li key={step.label}>
                      <strong className="font-semibold text-gray-900">
                        {step.label}
                      </strong>{" "}
                      – {step.description}
                    </li>
                  ))}
                </ul>
              )}

              {section.closing && (
                <p className="pt-1 text-[13.5px] leading-relaxed text-gray-800">
                  {section.closing}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
