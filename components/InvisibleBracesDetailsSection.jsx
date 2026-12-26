import React from "react";

const DEFAULT_DETAILS = {
  heading:
    "Straighten Your Smile Invisibly with Invisible Braces at Mission Smile",
  introParagraphs: [
    "Invisible braces, also known as clear aligners, are the most advanced and comfortable way to achieve a perfectly aligned smile without metal brackets or wires. At Mission Smile Dental Hospital, Kolkata, we specialise in Invisalign and custom clear aligner treatments designed for adults, teens, and even complex orthodontic cases.",
    "Our clear aligners are transparent, removable, painless, and customised using 3D digital scans, making them an ideal choice for professionals, students, and anyone seeking a discreet orthodontic solution.",
  ],
  whyChoose: {
    heading: "Why Choose Invisible Braces at Mission Smile?",
    bullets: [
      "Virtually invisible – no one can tell you're wearing them",
      "Comfortable, smooth, and metal-free",
      "Faster results with predictable 3D planning",
      "Eat anything – aligners are fully removable",
      "Suitable for crowding, spacing, bite correction & complex cases",
      "Led by Dr. Angshuman Bhattacharya, Platinum Invisalign Provider",
    ],
    closingLines: [
      "Clear aligners offer aesthetics, convenience, and precision—helping you achieve a confident smile with the latest orthodontic technology.",
      "Sustainability by opting greener solutions.",
    ],
    image: {
      src: "https://www.missionsmile.net/wp-content/uploads/2025/09/Invisible-Braces-1.webp",
      alt: "Dental specialist examining clear aligners on a smiling patient",
    },
  },
  sustainability: {
    heading: "How SmartTrack® Plastic in Invisalign Supports Sustainability",
    description:
      "Invisalign aligners are made from SmartTrack®, a patented medical-grade, BPA-free and latex-free thermoplastic engineered to deliver precise tooth movement. Beyond clinical performance, SmartTrack also offers several environmental and sustainability advantages compared to traditional orthodontic materials.",
  },
  pillars: [
    {
      number: 1,
      title: "Reduced Material Waste",
      intro:
        "SmartTrack aligners are digitally designed using 3D planning and CAD-CAM technology, which means:",
      bullets: [
        "Minimal raw material wastage during manufacturing",
        "Fewer remakes compared to traditional braces",
        "Highly efficient production with optimised resin usage",
      ],
      footer:
        "Digital treatment planning eliminates the trial-and-error adjustments common in metal braces, reducing unnecessary consumption.",
      footerBold: ["Digital treatment planning"],
    },
    {
      number: 2,
      title: "Lighter Carbon Footprint Through Digital Workflows",
      intro: "The Invisalign system uses:",
      bullets: [
        "Digital impressions (iTero scans) instead of silicone impression material",
        "Virtual treatment simulations instead of multiple physical models",
        "Fewer clinical visits, reducing patient travel and energy use",
      ],
      footer:
        "Each step replaced digitally results in a smaller environmental impact.",
      footerBold: ["smaller environmental impact"],
    },
    {
      number: 3,
      title: "Long-Lasting, Durable Material = Fewer Replacements",
      intro: "SmartTrack is engineered for:",
      bullets: [
        "Higher elasticity",
        "Better force control",
        "Improved tear resistance",
      ],
      footer:
        "This means fewer broken aligners and lower repeat manufacturing, helping conserve material and energy resources.",
      footerBold: ["lower repeat manufacturing"],
    },
    {
      number: 4,
      title: "No Metal, No Chemicals, No Corrosion",
      intro:
        "Traditional braces use metal brackets, wires, elastics, and chemical disinfectants. SmartTrack plastic:",
      bullets: [
        "Contains no heavy metals",
        "Does not require chemical staining agents or corrosive cleaning",
        "Simplifies the sterilisation ecosystem",
      ],
      footer:
        "This results in cleaner, safer, and more environmentally responsible orthodontic workflows.",
      footerBold: ["cleaner, safer, and more environmentally responsible"],
    },
    {
      number: 5,
      title: "Smaller Packaging & Optimised Logistics",
      intro: "Align Technology has streamlined:",
      bullets: [
        "Compact packaging for aligners",
        "Bulk shipment consolidation",
        "Smart distribution networks",
      ],
      footer:
        "This leads to significant reductions in plastic packaging waste and fuel emissions.",
      footerBold: [
        "significant reductions in plastic packaging waste and fuel emissions",
      ],
    },
    {
      number: 6,
      title: "Commitment to Circularity and Recycling Initiatives",
      intro: "Align Technology has ongoing programs for:",
      bullets: [
        "Recycling of iTero scanner tips",
        "Energy-efficient manufacturing facilities",
        "Research into recyclable aligner materials",
      ],
      footer:
        "Though aligners cannot yet be recycled through standard municipal pathways, the company is actively progressing toward future circular system.",
      footerBold: ["future circular system"],
    },
  ],
  bandImages: {
    band1: {
      src: "https://www.missionsmile.net/wp-content/uploads/2026/08/transparent-teeth-braces-kolkata.webp",
      alt: "Smiling patient with clear aligners",
    },
    band2: {
      src: "https://www.missionsmile.net/wp-content/uploads/2026/08/invisible-teeth-braces-kolkata.webp",
      alt: "Close-up of clear orthodontic aligners being fitted",
    },
    band3: {
      src: "https://www.missionsmile.net/wp-content/uploads/2026/08/invisible-mouth-braces-in-kolkata.jpg",
      alt: "Clinician reviewing orthodontic hygiene in clinic",
    },
    band4: {
      src: "https://www.missionsmile.net/wp-content/uploads/2026/08/clear-braces-in-kolkata.jpg",
      alt: "Patient holding clear aligner tray with orthodontist at Mission Smile",
    },
  },
};

function renderHighlightedText(text, highlights = []) {
  if (!highlights.length) return text;

  const escaped = highlights.map((h) =>
    h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const regex = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(regex);

  return parts.map((part, idx) =>
    highlights.includes(part) ? (
      <strong key={idx} className="font-semibold text-gray-900">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

function PillarItem({ pillar }) {
  return (
    <div className="space-y-2 text-[13.5px] leading-relaxed text-gray-700">
      <h3 className="text-lg font-bold text-[#1d2d5c] sm:text-[20px]">
        {pillar.number}. {pillar.title}
      </h3>
      {pillar.intro && <p className="text-gray-800">{pillar.intro}</p>}
      <ul className="space-y-1.5 pl-0.5">
        {pillar.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2">
            <span
              aria-hidden="true"
              className="mt-0.5 text-xs leading-none text-gray-900"
            >
              ★
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      {pillar.footer && (
        <p className="pt-0.5 text-gray-800">
          {renderHighlightedText(pillar.footer, pillar.footerBold)}
        </p>
      )}
    </div>
  );
}

export default function InvisibleBracesDetailsSection({
  data = DEFAULT_DETAILS,
}) {
  const byNumber = Object.fromEntries(data.pillars.map((p) => [p.number, p]));

  return (
    <section className="w-full bg-white">
      {/* Centered Title & Intro */}
      <div className="pt-14 pb-10">
        <div>
          <h2 className="text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
            {data.heading}
          </h2>
          <div className="mt-5 space-y-2.5 px-2 text-left text-xs leading-relaxed text-gray-700 sm:text-[13.5px]">
            {data.introParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Tiny 4px vertical gap between stacked bands */}
      <div className="flex flex-col gap-8">
        {/* Band 1: Left text (Why Choose + SmartTrack) | Right image */}
        <div className="grid w-full grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-8 lg:col-span-6 lg:py-10">
            <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-[22px]">
              {data.whyChoose.heading}
            </h3>

            <ul className="mt-3 space-y-1.5 text-[13.5px] text-gray-800">
              {data.whyChoose.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 text-xs leading-none text-gray-900"
                  >
                    ★
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 space-y-2 text-[13.5px] leading-relaxed text-gray-700">
              {data.whyChoose.closingLines.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>

            <h3 className="mt-5 text-xl font-bold text-[#1d2d5c] sm:text-[22px]">
              {data.sustainability.heading}
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-gray-700">
              {data.sustainability.description}
            </p>
          </div>

          <div className="lg:col-span-6">
            <img
              src={data.whyChoose.image.src}
              alt={data.whyChoose.image.alt}
              loading="lazy"
              className="block h-full min-h-[300px] w-full px-2 object-cover"
            />
          </div>
        </div>

        {/* Band 2: Left image | Right text (1 & 2) */}
        <div className="grid w-full px-2 grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src={data.bandImages.band1.src}
              alt={data.bandImages.band1.alt}
              loading="lazy"
              className="block h-full min-h-[300px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center space-y-6 px-6 py-8 sm:px-10 lg:col-span-6 lg:py-10 lg:pl-10">
            <PillarItem pillar={byNumber[1]} />
            <PillarItem pillar={byNumber[2]} />
          </div>
        </div>

        {/* Band 3: Left text (3 & 4) | Right image */}
        <div className="grid w-full px-2 grid-cols-1 lg:grid-cols-12">
          <div className="flex flex-col justify-center space-y-6 px-6 py-8 sm:px-10 lg:col-span-6 lg:py-10 lg:pr-10">
            <PillarItem pillar={byNumber[3]} />
            <PillarItem pillar={byNumber[4]} />
          </div>

          <div className="lg:col-span-6">
            <img
              src={data.bandImages.band2.src}
              alt={data.bandImages.band2.alt}
              loading="lazy"
              className="block h-full min-h-[300px] w-full object-cover"
            />
          </div>
        </div>

        {/* Band 4: Left image | Right text (5) */}
        <div className="grid w-full px-2 grid-cols-1 items-start lg:grid-cols-12">
          <div className="lg:col-span-6">
            <img
              src={data.bandImages.band3.src}
              alt={data.bandImages.band3.alt}
              loading="lazy"
              className="block h-full min-h-[300px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-start px-6 py-8 sm:px-10 lg:col-span-6 lg:pt-14 lg:pb-10 lg:pl-10">
            <PillarItem pillar={byNumber[5]} />
          </div>
        </div>

        {/* Band 5: Left text (6) | Right image */}
        <div className="grid w-full px-2 grid-cols-1 items-start lg:grid-cols-12">
          <div className="flex flex-col justify-start px-6 py-8 sm:px-10 lg:col-span-6 lg:pt-14 lg:pb-10 lg:pr-10">
            <PillarItem pillar={byNumber[6]} />
          </div>

          <div className="lg:col-span-6">
            <img
              src={data.bandImages.band4.src}
              alt={data.bandImages.band4.alt}
              loading="lazy"
              className="block h-full min-h-[300px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
