import React from "react";

const DEFAULT_ITERO = {
  heading:
    "Accurate, Comfortable & Radiation Free Scanning at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is an iTero Digital Scan?",
      paragraphs: [
        {
          text: "An iTero digital scan is a fast, radiation-free intraoral scan that captures thousands of high-resolution images of your teeth and bite to create a precise 3D digital model of your mouth—without discomfort or mess.",
          bold: ["iTero digital scan", "3D digital model"],
        },
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of iTero Scanning",
      bullets: [
        { text: "No messy impression materials" },
        { text: "High-accuracy 3D digital models" },
        { text: "Instant visualisation of teeth and bite" },
        { text: "Improved fit and predictability of treatment" },
        { text: "Faster diagnosis and treatment planning" },
        { text: "Comfortable for children and adults" },
      ],
    },
    {
      id: "how-enhances",
      heading: "How iTero Enhances Your Treatment",
      intro: "iTero digital scans play a key role in:",
      bullets: [
        { text: "Clear aligner and Invisalign planning", bold: true },
        { text: "Digital smile design", bold: true },
        { text: "Crowns, veneers, and restorations", bold: true },
        { text: "Implant and orthodontic treatments", bold: false },
      ],
      closing: {
        text: "Experience precision dentistry at its best at Mission Smile Dental Centre, Kolkata",
        bold: ["Mission Smile Dental Centre, Kolkata"],
      },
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

export default function IteroInfoSection({ data = DEFAULT_ITERO }) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto px-2 sm:px-2">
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
                    <li key={bullet.text} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-xs leading-none text-[#1d2d5c]"
                      >
                        ★
                      </span>
                      <span
                        className={
                          bullet.bold ? "font-semibold text-gray-900" : ""
                        }
                      >
                        {bullet.text}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {section.closing && (
                <p className="pt-1 text-[13.5px] leading-relaxed text-gray-800">
                  {renderBoldSegments(section.closing.text, section.closing.bold)}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
