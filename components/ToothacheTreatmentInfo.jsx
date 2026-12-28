import React from "react";

const DEFAULT_TOOTHACHE_CAUSES = {
  introParagraph: {
    text: "A toothache is more than just discomfort—it can be a sign of an underlying dental problem that needs prompt attention. At Mission Smile Dental Centre, we provide accurate diagnosis and effective toothache treatment to relieve pain quickly and protect your long-term oral health.",
    bold: [
      "Mission Smile Dental Centre",
      "accurate diagnosis and effective toothache treatment",
    ],
  },
  heading: "What Causes a Toothache?",
  listIntro: "Tooth pain can occur for several reasons, including:",
  bullets: [
    "Tooth decay or cavities",
    "Gum infection or inflammation",
    "Cracked or broken tooth",
    "Dental abscess or infection",
    "Worn-out fillings or crowns",
    "Impacted wisdom teeth",
    "Sensitivity due to enamel wear",
  ],
  closingNote:
    "Identifying the exact cause is essential for proper treatment.",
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

export default function ToothacheTreatmentInfoSection({
  data = DEFAULT_TOOTHACHE_CAUSES,
}) {
  return (
    <section className="w-full bg-white py-10 sm:py-14">
      <div className="px-6 sm:px-4">
        {/* Opening Paragraph */}
        <p className="text-[14px] leading-relaxed text-gray-800 sm:text-[15px]">
          {renderBoldSegments(
            data.introParagraph.text,
            data.introParagraph.bold
          )}
        </p>

        {/* Heading & Causes List */}
        <div className="mt-7 space-y-3">
          <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
            {data.heading}
          </h2>

          <p className="text-[14px] leading-relaxed text-gray-800 sm:text-[15px]">
            {data.listIntro}
          </p>

          <ul className="space-y-2 pt-0.5 text-[14px] text-gray-800 sm:text-[15px]">
            {data.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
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

          {data.closingNote && (
            <p className="pt-0.5 text-[14px] leading-relaxed text-gray-800 sm:text-[15px]">
              {data.closingNote}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
