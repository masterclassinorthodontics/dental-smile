import React from "react";

const DEFAULT_DIGITAL_DENTISTRY = {
  heading: "Advanced, Precise & Patient Centric Care at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is Digital Dentistry?",
      paragraphs: [
        {
          text: "Digital dentistry refers to the use of computer-based and technology-driven dental systems for diagnosis, treatment planning, and execution. This modern approach replaces conventional guesswork with precision, predictability, and efficiency, resulting in better patient experiences and long-term results.",
          bold: [
            "computer-based and technology-driven dental systems",
            "precision, predictability, and efficiency",
          ],
        },
      ],
    },
    {
      id: "services",
      heading: "Our Digital Dentistry Services in Kolkata",
      features: [
        {
          title: "Digital Smile Design (DSD)",
          text: "We digitally design your smile even before treatment begins. Using facial analysis and smile simulations, patients can preview their expected results, ensuring complete confidence and satisfaction.",
          bold: ["preview their expected results"],
        },
        {
          title: "Intraoral Scanners (No More Messy Impressions)",
          text: "Our high-resolution intraoral scanners provide accurate digital impressions—eliminating discomfort associated with traditional impression materials and significantly improving fit and accuracy.",
          bold: ["high-resolution intraoral scanners"],
        },
        {
          title: "CAD/CAM Dentistry",
          text: "Using Computer-Aided Design and Manufacturing, we fabricate crowns and bridges to restore the implants with micron-level precision—ensuring excellent aesthetics and long-lasting restorations.",
          bold: ["Computer-Aided Design and Manufacturing"],
        },
        {
          title: "Digital Implant Planning & Guided Implant Surgery",
          text: "With 3D digital implant planning and CBCT integration, implants are placed with exceptional accuracy, reduced surgical time, minimal discomfort, and faster healing.",
          bold: ["3D digital implant planning and CBCT integration"],
        },
        {
          title: "Digital X-Rays & 3D CBCT Imaging",
          text: "Low-radiation digital radiography and CBCT scans provide detailed views of teeth, jaws, nerves, and bone, enabling precise diagnosis and safe treatment planning.",
          bold: ["digital radiography and CBCT scans"],
        },
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Digital Dentistry at Mission Smile",
      hasCheckIcon: true,
      bullets: [
        "Higher accuracy and precision",
        "Faster treatment timelines",
        "Enhanced comfort and safety",
        "Minimally invasive procedures",
        "Predictable, aesthetic outcomes",
        "Reduced chair-time and repeat visits",
      ],
    },
    {
      id: "why-choose",
      heading:
        "Why Choose Mission Smile Dental Centre for Digital Dentistry in Kolkata?",
      paragraphs: [
        {
          text: "Mission Smile Dental Centre combines state-of-the-art digital technology with experienced clinical expertise. Our clinicians are trained to leverage digital workflows not as shortcuts, but as tools to enhance clinical excellence and patient trust.",
          bold: [
            "state-of-the-art digital technology with experienced clinical expertise",
            "enhance clinical excellence and patient trust",
          ],
        },
        {
          text: "Whether it is a single-tooth restoration, smile makeover, orthodontic correction, or full-mouth rehabilitation, our digital approach ensures precision in every step.",
          bold: ["precision in every step"],
        },
      ],
    },
    {
      id: "experience-future",
      heading: "Experience the Future of Dentistry—Today",
      paragraphs: [
        {
          text: "If you are looking for advanced digital dentistry in Kolkata, Mission Smile Dental Centre offers technology-driven care designed around your comfort, safety, and smile goals.",
          bold: ["advanced digital dentistry in Kolkata"],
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

export default function DigitalDentistryInfoSection({
  data = DEFAULT_DIGITAL_DENTISTRY,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="px-6 sm:px-4">
        {/* Centered Main Heading */}
        <h2 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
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

              {section.features && (
                <div className="space-y-3 pt-1">
                  {section.features.map((feature) => (
                    <div key={feature.title} className="space-y-1.5">
                      <h4 className="flex items-start gap-1.5 text-[14px] font-bold text-gray-900">
                        <span aria-hidden="true" className="leading-snug">
                          ✓
                        </span>
                        <span>{feature.title}</span>
                      </h4>
                      <p className="text-[13.5px] leading-relaxed text-gray-800">
                        {renderBoldSegments(feature.text, feature.bold)}
                      </p>
                    </div>
                  ))}
                </div>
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
