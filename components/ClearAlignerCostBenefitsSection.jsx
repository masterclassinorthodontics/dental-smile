import React from "react";

const DEFAULT_COST_BENEFITS = {
  costHeading: "Clear Aligner Cost in Kolkata",
  costIntro: "The cost of clear aligners varies depending on:",
  costFactors: [
    "Severity of the case",
    "Duration of treatment",
    "Number of trays required",
    "Brand (Invisalign / premium customised aligners)",
  ],
  providerIntro: "At Mission Smile, we provide:",
  providerItems: [
    { text: "Transparent pricing", bold: true },
    { text: "Detailed treatment plans", bold: false },
    { text: "Flexible EMIs", bold: false },
  ],
  benefitsHeading: "Benefits of Clear Aligners",
  benefits: [
    { prefix: "Virtually ", highlight: "invisible", suffix: " – smile freely" },
    { prefix: "", highlight: "Removable", suffix: " for eating and brushing" },
    { text: "Reduced clinic visits" },
    { text: "Faster results in many cases" },
    { text: "More hygienic than braces" },
    { text: "Ideal for professional lifestyles" },
  ],
};

export default function ClearAlignerCostBenefitsSection({
  data = DEFAULT_COST_BENEFITS,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
        {/* Clear Aligner Cost in Kolkata */}
        <h2 className="text-2xl font-bold tracking-tight text-[#1d2d5c] sm:text-3xl">
          {data.costHeading}
        </h2>

        <p className="mt-4 text-sm text-gray-800 sm:text-[15px]">
          {data.costIntro}
        </p>

        <ul className="mt-5 space-y-4 text-sm text-gray-900 sm:text-[15px]">
          {data.costFactors.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="mt-4 text-sm text-gray-800 sm:text-[15px]">
          {data.providerIntro}
        </p>

        <ul className="mt-5 space-y-4 text-sm text-gray-900 sm:text-[15px]">
          {data.providerItems.map((item) => (
            <li
              key={item.text}
              className={item.bold ? "font-bold text-gray-900" : ""}
            >
              {item.text}
            </li>
          ))}
        </ul>

        {/* Benefits of Clear Aligners */}
        <h2 className="mt-10 text-2xl font-bold tracking-tight text-[#1d2d5c] sm:text-3xl">
          {data.benefitsHeading}
        </h2>

        <ul className="mt-5 space-y-4 text-sm text-gray-900 sm:text-[15px]">
          {data.benefits.map((benefit, idx) => (
            <li key={idx}>
              {benefit.highlight ? (
                <>
                  {benefit.prefix}
                  <strong className="font-bold text-gray-900">
                    {benefit.highlight}
                  </strong>
                  {benefit.suffix}
                </>
              ) : (
                benefit.text
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
