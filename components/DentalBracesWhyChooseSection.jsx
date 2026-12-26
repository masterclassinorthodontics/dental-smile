import React from "react";

const DEFAULT_WHY_CHOOSE = {
  whyChooseHeading: "Why Choose Us",
  whyChooseCopy:
    "Mission Smile stands out as a trusted name for orthodontic care in Kolkata. Our team includes experienced braces specialists in Kolkata, many trained at AIIMS and other renowned institutions. We utilize advanced technology to ensure precise and effective treatments. Patient-centered care is our priority, and we customize treatment plans to meet your unique needs and preferences. With numerous success stories, we are recognized as one of the leading providers of dental braces in Kolkata.",
  experienceHeading:
    "Experience Dental Braces Treatment in Kolkata at Mission Smile",
  experienceLines: [
    "Your journey to a confident smile begins here. At Mission Smile, we combine expertise, innovation, and compassionate care to deliver outstanding results.",
    "Whether you're looking for traditional braces or modern clear aligners, our best braces doctors in Kolkata are here to help you every step of the way.",
  ],
  cta: {
    prefix: "",
    linkText: "Contact us today",
    href: "#reach-out",
    suffix:
      " to schedule your consultation and take the first step towards your dream smile.",
  },
};

export default function DentalBracesWhyChooseSection({
  data = DEFAULT_WHY_CHOOSE,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6 text-center sm:px-10">
        {/* Why Choose Us */}
        <h2 className="text-2xl font-bold tracking-tight text-[#1d2d5c] sm:text-3xl">
          {data.whyChooseHeading}
        </h2>
        <p className="mt-4 text-xs leading-relaxed text-gray-800 sm:text-[14px]">
          {data.whyChooseCopy}
        </p>

        {/* Experience Dental Braces */}
        <h2 className="mt-10 text-2xl font-bold tracking-tight text-[#1d2d5c] sm:text-3xl">
          {data.experienceHeading}
        </h2>
        <div className="mt-4 space-y-1.5 text-xs leading-relaxed text-gray-800 sm:text-[14px]">
          {data.experienceLines.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
          <p>
            {data.cta.prefix}
            <a
              href={data.cta.href}
              className="text-[#2ca7e0] transition-colors hover:underline"
            >
              {data.cta.linkText}
            </a>
            {data.cta.suffix}
          </p>
        </div>
      </div>
    </section>
  );
}
