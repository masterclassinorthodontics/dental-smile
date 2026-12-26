import React from "react";

const DEFAULT_ALL_ON_4 = {
  heading: "Fixed Full-Arch Teeth Replacement at Mission Smile Dental Centre",
  sections: [
    {
      id: "what-is",
      heading: "What is All-on-4 Implant Treatment?",
      paragraphs: [
        {
          text: "All-on-4 is a full-arch dental implant technique where four strategically placed implants support an entire set of fixed prosthetic teeth. This approach maximises existing bone, often eliminating the need for extensive bone grafting.",
          bold: ["All-on-4", "four strategically placed implants"],
        },
      ],
    },
    {
      id: "benefits",
      heading: "Benefits of All-on-4 Dental Implants",
      hasCheckIcon: true,
      bullets: [
        "Fixed, non-removable teeth",
        "Immediate improvement in function and aesthetics",
        "Strong chewing ability and speech comfort",
        "Reduced need for bone grafting",
        "Shorter treatment time compared to traditional implants",
        "Long-term stability and jawbone preservation",
      ],
    },
    {
      id: "ideal-candidate",
      heading: "Who is an Ideal Candidate?",
      intro: "All-on-4 implants are ideal for patients who:",
      bullets: [
        "Have lost most or all teeth in one jaw",
        "Struggle with loose or uncomfortable dentures",
        "Have reduced bone volume in certain areas",
        "Seek a permanent, cost-effective full-arch solution",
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
      heading: "Why Choose Mission Smile for All-on-4 Implants in Kolkata?",
      paragraphs: [
        {
          text: "Our centre combines advanced digital implant technology with experienced clinical expertise, delivering full-arch restorations that are functionally strong, biologically sound, and aesthetically natural.",
          bold: [
            "advanced digital implant technology with experienced clinical expertise",
            "functionally strong, biologically sound, and aesthetically natural",
          ],
        },
        {
          text: "If you are searching for All-on-4 dental implants in Kolkata, Mission Smile Dental Centre offers personalised, precision-driven implant care with reliable long-term results.",
          bold: ["All-on-4 dental implants in Kolkata"],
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

export default function AllFourDentalImplantInfoSection({ data = DEFAULT_ALL_ON_4 }) {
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
