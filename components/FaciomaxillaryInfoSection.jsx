import React from "react";

const DEFAULT_FACIOMAXILLARY = {
  sections: [
    {
      id: "what-is",
      heading: "What is Faciomaxillary Treatment?",
      width: "wide",
      paragraphs: [
        {
          text: "Faciomaxillary treatment addresses disorders of the facial bones, jaws, oral cavity, and surrounding tissues. It plays a vital role in restoring function, facial balance, and oral health following trauma, disease, or developmental concerns.",
          bold: ["facial bones, jaws, oral cavity, and surrounding tissues"],
        },
      ],
    },
    {
      id: "conditions-managed",
      heading: "Conditions Managed",
      width: "narrow",
      intro: "Faciomaxillary care at Mission Smile includes management of:",
      bulletType: "arrow",
      bullets: [
        "Jaw fractures and facial trauma",
        "Impacted and surgically complex tooth removal",
        "Facial infections and cysts",
        "Oral lesions (including cancerous lesions) and soft tissue conditions",
        "Temporomandibular joint (TMJ) disorders",
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of Early & Expert Faciomaxillary Care",
      width: "narrow",
      bulletType: "check",
      bullets: [
        "Accurate diagnosis with advanced imaging",
        "Restoration of jaw function and facial harmony",
        "Reduced complications and faster recovery",
        "Integrated dental and surgical planning",
        "Emphasis on safety, precision, and comfort",
      ],
    },
    {
      id: "digital-precision",
      heading: "Digital & Multidisciplinary Precision",
      width: "narrow",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, faciomaxillary treatment is supported by 3D imaging, digital planning, and multidisciplinary collaboration, ensuring each case is approached with clinical precision and patient-centric care.",
          bold: [
            "3D imaging, digital planning, and multidisciplinary collaboration",
          ],
        },
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Faciomaxillary Treatment in Kolkata?",
      width: "narrow",
      paragraphs: [
        {
          text: "Our centre combines specialised expertise, modern infrastructure, and evidence-based protocols to manage complex faciomaxillary conditions with confidence and care.",
          bold: [
            "specialised expertise, modern infrastructure, and evidence-based protocols",
          ],
        },
        {
          text: "If you are looking for expert faciomaxillary treatment in Kolkata, Mission Smile Dental Centre offers trusted, comprehensive solutions tailored to individual clinical needs.",
          bold: ["expert faciomaxillary treatment in Kolkata"],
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

export default function FaciomaxillaryInfoSection({
  data = DEFAULT_FACIOMAXILLARY,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="space-y-10 sm:space-y-12">
        {data.sections.map((section) => (
          <div
            key={section.id}
            className={`mx-auto px-6 sm:px-4 ${
              section.width === "wide" ? "max-w-[1440px]" : "max-w-5xl"
            }`}
          >
            {/* Centered Navy Heading */}
            <h2 className="text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
              {section.heading}
            </h2>

            {/* Left-Aligned Content */}
            <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-gray-800 sm:text-[16px]">
              {section.paragraphs &&
                section.paragraphs.map((item, idx) => (
                  <p key={idx}>
                    {renderBoldSegments(item.text, item.bold)}
                  </p>
                ))}

              {section.intro && <p>{section.intro}</p>}

              {section.bullets && (
                <ul className="space-y-2.5 pt-1">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      {section.bulletType === "arrow" && (
                        <span
                          aria-hidden="true"
                          className="text-sm leading-6 text-gray-800"
                        >
                          &gt;
                        </span>
                      )}
                      {section.bulletType === "check" && (
                        <span
                          aria-hidden="true"
                          className="mt-1 text-sm leading-none"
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
          </div>
        ))}
      </div>
    </section>
  );
}
