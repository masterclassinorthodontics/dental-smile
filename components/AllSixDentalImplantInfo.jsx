import React from "react";

const DEFAULT_ALL_ON_4 = {
  heading: "Fixed Full-Arch Teeth Replacement at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is All-on-6 Implant Treatment?",
      paragraphs: [
        {
          text: "All-on-6 is a full-mouth rehabilitation procedure where six dental implants support a complete set of fixed prosthetic teeth. It is an ideal option for patients seeking a permanent alternative to removable dentures.",
          bold: ["All-on-6", "four strategically placed implants"],
        },
      ],
    },
    {
      id: "benefits",
      heading: "Key Benefits of All-on-6 Implants",
      hasCheckIcon: true,
      bullets: [
        "Fixed, non-removable teeth",
        "Strong bite force and chewing efficiency",
        "Natural-looking smile and facial support",
        "Long-lasting and stable solution",
        "Improved comfort compared to dentures",
        "Helps preserve jawbone and facial structureon",
      ],
    },
    {
      id: "ideal-candidate",
      heading: "Who is a Suitable Candidate?",
      intro: "All-on-6 implants are suitable for patients who:",
      bullets: [
        "Have lost most or all teeth in one or both jaws",
        "Are unhappy with loose or removable dentures",
        "Have adequate bone support or can be digitally planned for implant placements",
      ],
    },
    {
      id: "digital-precision",
      heading: "Digitally Planned Precision at Mission Smile",
      paragraphs: [
        {
          text: "At Mission Smile Dental Centre, All-on-4 implant treatment is planned using digital scans, CBCT imaging, and guided implant protocols to ensure accurate placement, safety, and predictable outcomes.",
          bold: ["digital scans, CBCT imaging, and guided implant protocols"],
        },
      ],
    },
    {
      id: "why-choose",
      heading: "Why Choose Mission Smile for All-on-6 Implants in Kolkata?",
      paragraphs: [
        {
          text: "Our centre combines advanced implant technology with experienced clinical expertise, ensuring full-arch restorations that are functionally strong, biologically sound, and aesthetically pleasing.",
          bold: [
            "advanced digital implant technology with experienced clinical expertise",
            "advanced implant technology with experienced clinical expertise",
          ],
        },
        {
          text: "If you are searching for All-on-6 dental implants in Kolkata, Mission Smile Dental Centre offers personalised, precision-driven implant care with long-term success.",
          bold: ["All-on-6 dental implants in Kolkata,"],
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

export default function AllSixDentalImplantInfoSection({ data = DEFAULT_ALL_ON_4 }) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto w-full px-6 sm:px-4">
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
                        <span aria-hidden="true" className="text-xs leading-none mt-0.5">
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
