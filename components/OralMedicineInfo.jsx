import React from "react";

const DEFAULT_ORAL_MEDICINE = {
  heading:
    "Early Detection, Accurate Diagnosis & Preventive Care at Mission Smile Dental Centre",
  blocks: [
    {
      id: "what-is",
      align: "left",
      heading: "What is Oral Medicine?",
      paragraphs: [
        {
          text: "Oral Medicine focuses on the diagnosis and non-surgical management of oral mucosal diseases, chronic oral pain, ulcers, infections, and precancerous conditions. It bridges dentistry and medicine to identify underlying systemic or local causes of oral symptoms.",
          bold: [
            "oral mucosal diseases, chronic oral pain, ulcers, infections, and precancerous conditions",
          ],
        },
      ],
    },
    {
      id: "screening-services",
      align: "right",
      heading: "Oral Cancer Screening Services",
      intro: "Our oral cancer screening includes:",
      bulletType: "arrow",
      bullets: [
        "Comprehensive oral soft tissue examination",
        "Screening for white patches (leukoplakia), red lesions (erythroplakia), and non-healing ulcers",
        "Assessment of tobacco-, gutkha-, and smoking-related lesions",
        "Evaluation of suspicious growths or changes in oral tissues",
      ],
    },
    {
      id: "why-important",
      align: "left",
      heading: "Why Oral Cancer Screening is Important",
      bulletType: "check",
      bullets: [
        "Detects oral cancer at an early, treatable stage",
        "Identifies precancerous conditions before progression",
        "Essential for tobacco and alcohol users",
        "Quick, painless, and non-invasive examination",
        "Improves long-term prognosis and survival rates",
      ],
    },
    {
      id: "who-should-undergo",
      align: "right",
      heading: "Who Should Undergo Screening?",
      bulletType: "asterisk",
      bullets: [
        "Individuals with tobacco, smoking, or alcohol habits",
        "Patients with persistent mouth ulcers or oral pain",
        "Those experiencing unexplained oral changes",
        "Anyone seeking preventive oral health care",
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

export default function OralMedicineInfoSection({ data = DEFAULT_ORAL_MEDICINE }) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="px-6 sm:px-4">
        {/* Centered Main Heading */}
        <h2 className="mx-auto max-w-5xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
          {data.heading}
        </h2>

        {/* Alternating Left / Right Zig-Zag Rows */}
        <div className="mt-10 space-y-10 lg:space-y-12">
          {data.blocks.map((block) => {
            const sideClass =
              block.align === "right"
                ? "lg:ml-auto lg:w-[48%]"
                : "lg:mr-auto lg:w-[48%]";

            return (
              <div key={block.id} className={`w-full space-y-3 ${sideClass}`}>
                <h3 className="text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
                  {block.heading}
                </h3>

                {block.intro && (
                  <p className="text-[14px] leading-relaxed text-gray-800 sm:text-[15px]">
                    {block.intro}
                  </p>
                )}

                {block.paragraphs &&
                  block.paragraphs.map((item, idx) => (
                    <p
                      key={idx}
                      className="text-[14px] leading-relaxed text-gray-800 sm:text-[15px]"
                    >
                      {renderBoldSegments(item.text, item.bold)}
                    </p>
                  ))}

                {block.bullets && (
                  <ul className="space-y-2 pt-0.5 text-[14px] text-gray-800 sm:text-[15px]">
                    {block.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        {block.bulletType === "arrow" && (
                          <span
                            aria-hidden="true"
                            className="text-xs leading-6 text-gray-800"
                          >
                            &gt;
                          </span>
                        )}
                        {block.bulletType === "check" && (
                          <span
                            aria-hidden="true"
                            className="mt-1 text-sm leading-none"
                          >
                            ✅
                          </span>
                        )}
                        {block.bulletType === "asterisk" && (
                          <span
                            aria-hidden="true"
                            className="text-sm leading-6 text-gray-800"
                          >
                            *
                          </span>
                        )}
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
