import React from "react";

const DEFAULT_NITROUS_OXIDE_SEDATION = {
  heading:
    "Safe, Gentle & Anxiety Free Dental Care at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is Nitrous Oxide Sedation?",
      paragraphs: [
        {
          text: "Nitrous oxide sedation involves inhalation of a controlled mixture of oxygen and nitrous oxide through a nasal mask. It induces a state of deep relaxation while keeping the patient fully conscious, responsive, and comfortable throughout the dental procedure.",
          bold: [
            "deep relaxation while keeping the patient",
            "fully conscious, responsive, and comfortable",
          ],
        },
      ],
      bulletType: "arrow",
      bullets: [
        "Patients with dental anxiety or fear",
        "Children and adults who are apprehensive about dental treatment",
        "Patients with a strong gag reflex",
        "Individuals undergoing longer or complex dental procedures",
      ],
    },
    {
      id: "key-benefits",
      heading: "Key Benefits of Nitrous Oxide Sedation",
      bulletType: "check",
      bullets: [
        "Rapid onset and quick recovery",
        "Safe and non-invasive",
        "Adjustable sedation levels during treatment",
        "No injections or lingering drowsiness",
        "Patients can resume normal activities soon after",
      ],
    },
    {
      id: "safety",
      heading: "Safety at Mission Smile Dental Centre",
      paragraphs: [
        {
          text: "Nitrous oxide sedation at Mission Smile is administered by trained dental professionals using advanced monitoring systems and strict safety protocols. The technique has an excellent safety profile and is suitable for both adults and children when clinically indicated.",
          bold: ["trained dental professionals"],
        },
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for Sedation Dentistry in Kolkata?",
      paragraphs: [
        {
          text: "Mission Smile Dental Centre combines clinical expertise, modern infrastructure, and patient-centric care to ensure stress-free dental experiences.",
          bold: [
            "clinical expertise, modern infrastructure, and patient-centric care",
          ],
        },
        {
          text: "If you are looking for safe nitrous oxide sedation dentistry in Kolkata, Mission Smile Dental Centre offers a gentle solution that makes dental visits comfortable and stress-free.",
          bold: ["safe nitrous oxide sedation dentistry in Kolkata"],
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

export default function N2OConsciousInfoSection({
  data = DEFAULT_NITROUS_OXIDE_SEDATION,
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
