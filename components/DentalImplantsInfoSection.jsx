import React from "react";

const DEFAULT_DENTAL_IMPLANTS = {
  heading:
    "Dental Implants in Kolkata – Permanent, Natural & Long-Lasting Tooth Replacement",
  intro: {
    prefix: "If you are looking for the ",
    bold: ["best dental implants in Kolkata"],
    suffix:
      ", Mission Smile Dental Centre offers world-class implant dentistry backed by advanced technology, experienced surgeons, and internationally trusted implant systems. Dental implants are the most reliable, natural-looking, and long-lasting solution for missing teeth and our team ensures a safe, painless, and predictable treatment experience.",
  },
  firstBand: {
    imageSide: "right",
    align: "top",
    heading: "What Are Dental Implants?",
    paragraphs: [
      {
        text: "Dental implants are titanium replacements for tooth roots, placed safely into the jawbone to support crowns, bridges, or full-mouth prostheses. They function and feel like natural teeth, restoring your smile, bite, and confidence.",
        bold: ["titanium replacements for tooth roots"],
      },
    ],
    image: {
      src: "https://www.missionsmile.net/wp-content/uploads/2026/12/dental-implant-price-in-kolkata.webp",
      alt: "Dentist performing a dental checkup with a smiling young patient",
    },
  },
  bands: [
    {
      id: "trusted-centre",
      imageSide: "left",
      align: "top",
      heading:
        "Why Mission Smile Is One of Kolkata's Most Trusted Dental Implant Centres",
      subsections: [
        {
          title: "Highly Experienced Implant Specialists",
          paragraphs: [
            {
              text: "Our implant team is trained in advanced surgical protocols, including Bone grafting, Sinus lifts, and Full-mouth rehabilitation. We provide All-on-4, All-on-6, Paulo Malo design framework, Zygomatic implants,",
              bold: ["advanced surgical protocols"],
            },
          ],
        },
        {
          title: "International-Quality Implant Systems",
          intro: "We use globally recognised brands.",
          bullets: [
            {
              text: "These ensure excellent integration, long-term durability, and superior aesthetics.",
            },
          ],
        },
        {
          title: "CBCT-Guided Implant Surgery",
          intro:
            "Mission Smile uses 3D CBCT scanning and computer-guided implant planning, offering:",
          introBold: ["3D CBCT scanning"],
          bullets: [
            { text: "Maximum accuracy" },
            { text: "Minimally invasive surgery" },
            { text: "Faster recovery" },
            { text: "Better long-term success" },
          ],
        },
        {
          title: "Single Tooth, Multiple Teeth & Full Mouth Implants",
          intro:
            "Whether you have one missing tooth or need a full-mouth transformation, we offer solutions such as:",
          bullets: [
            { text: "Single tooth implant" },
            { text: "Implant-supported bridges" },
            { text: "All-on-4 / All-on-6 implants" },
            { text: "Basal implants (for low bone cases)" },
            {
              text: "Immediate implants & same-day teeth options.Single tooth implants.Immediate load wherever applicable",
            },
          ],
        },
        {
          title: "Painless & Comfortable Procedure",
          paragraphs: [
            {
              text: "We use advanced anaesthesia systems and modern surgical techniques for pain-free treatment and rapid healing.",
            },
          ],
        },
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/12/replacement-for-broken-teeth-kolkata.webp",
        alt: "Dental implant fixture held with surgical instruments",
      },
    },
    {
      id: "benefits",
      imageSide: "right",
      align: "top",
      heading: "Benefits of Dental Implants",
      bullets: [
        { text: "Look and feel like natural teeth" },
        { text: "Restore chewing power" },
        { text: "Prevent bone loss in the jaw" },
        { text: "Improve facial aesthetics" },
        { text: "No slipping like dentures" },
        { text: "Long-lasting and highly stable" },
        { text: "Enhance speech and overall confidence" },
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/12/modern-dental-implant-solutions-kolkata.webp",
        alt: "Dentist holding a dental implant crown during consultation",
      },
    },
    {
      id: "good-candidate",
      imageSide: "left",
      align: "top",
      heading: "Who Is a Good Candidate for Dental Implants?",
      intro: "You are a suitable candidate if you have:",
      bullets: [
        { text: "One or more missing teeth" },
        { text: "Good oral hygiene" },
        { text: "Sufficient jawbone (or are willing for bone grafting)" },
        { text: "No uncontrolled medical conditions" },
      ],
      closing:
        "Even patients with low bone can often receive implants through advanced techniques.",
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/12/teeth-replacement-without-dentures-kolkata.webp",
        alt: "Dental implant model displayed in clinic",
      },
    },
    {
      id: "cost",
      imageSide: "right",
      align: "top",
      heading: "Cost of Dental Implants in Kolkata",
      intro: "The cost varies depending on:",
      bullets: [
        { text: "Implant brand" },
        { text: "Number of implants" },
        { text: "Need for grafting or sinus lift" },
        { text: "Type of crown (ceramic/zirconia)" },
      ],
      closing:
        "Mission Smile offers affordable EMI plans and transparent pricing with no hidden costs.",
      closingBold: ["affordable EMI plans"],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/12/qualified-dental-implant-specialist-kolkata.webp",
        alt: "Implantologist holding a tooth and implant model",
      },
    },
    {
      id: "book-consultation",
      imageSide: "left",
      align: "top",
      heading: "Book Your Dental Implant Consultation Today",
      paragraphs: [
        {
          text: "Restore your smile with safe, durable, and natural-looking dental implants at Mission Smile Dental Centre. Our expert team ensures world-class care with long-term success.",
          bold: ["dental implants"],
        },
        {
          text: "Call now or book an appointment online.",
          allBold: true,
        },
        {
          text: "Your smile is ours too",
          italic: true,
        },
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/12/painless-dental-implant-treatment-kolkata.webp",
        alt: "Close-up of dental implant placement procedure",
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

function BandTextColumn({ band }) {
  const isTop = band.align === "top";

  return (
    <div
      className={`flex flex-col px-6 py-8 sm:px-10 lg:col-span-6 ${
        isTop ? "justify-start lg:pt-12 lg:pb-10" : "justify-center lg:py-10"
      } ${band.imageSide === "right" ? "lg:pr-10" : "lg:pl-10"}`}
    >
      <h3 className="text-xl font-bold leading-snug text-[#1d2d5c] sm:text-[22px]">
        {band.heading}
      </h3>

      {band.intro && (
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-gray-800">
          {renderBoldSegments(band.intro, band.introBold)}
        </p>
      )}

      {band.paragraphs && (
        <div className="mt-2.5 space-y-2.5 text-[13.5px] leading-relaxed text-gray-800">
          {band.paragraphs.map((item, idx) => (
            <p
              key={idx}
              className={`${item.allBold ? "font-semibold text-gray-900" : ""} ${
                item.italic ? "italic text-gray-900" : ""
              }`}
            >
              {item.allBold || item.italic
                ? item.text
                : renderBoldSegments(item.text, item.bold)}
            </p>
          ))}
        </div>
      )}

      {band.bullets && (
        <ul className="mt-3 space-y-1.5 text-[13.5px] text-gray-800">
          {band.bullets.map((bullet) => (
            <li key={bullet.text} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-0.5 text-xs leading-none text-[#1d2d5c]"
              >
                ★
              </span>
              <span>{bullet.text}</span>
            </li>
          ))}
        </ul>
      )}

      {band.subsections && (
        <div className="mt-4 space-y-3.5 text-[13.5px] leading-relaxed text-gray-800">
          {band.subsections.map((sub) => (
            <div key={sub.title}>
              <h4 className="text-base font-bold text-[#1d2d5c] sm:text-[17px]">
                {sub.title}
              </h4>

              {sub.intro && (
                <p className="mt-1 text-gray-800">
                  {renderBoldSegments(sub.intro, sub.introBold)}
                </p>
              )}

              {sub.paragraphs &&
                sub.paragraphs.map((item, idx) => (
                  <p key={idx} className="mt-1 text-gray-800">
                    {renderBoldSegments(item.text, item.bold)}
                  </p>
                ))}

              {sub.bullets && (
                <ul className="mt-1.5 space-y-1 text-gray-800">
                  {sub.bullets.map((bullet) => (
                    <li key={bullet.text} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-xs leading-none text-[#1d2d5c]"
                      >
                        ★
                      </span>
                      <span>{bullet.text}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {band.closing && (
        <p className="mt-4 text-[13.5px] leading-relaxed text-gray-800">
          {renderBoldSegments(band.closing, band.closingBold)}
        </p>
      )}
    </div>
  );
}

export default function DentalImplantsInfoSection({
  data = DEFAULT_DENTAL_IMPLANTS,
}) {
  const firstImageEl = (
    <div className="lg:col-span-6">
      <img
        src={data.firstBand.image.src}
        alt={data.firstBand.image.alt}
        loading="lazy"
        className="block h-full min-h-[300px] w-full object-cover"
      />
    </div>
  );

  const firstTextEl = <BandTextColumn band={data.firstBand} />;

  return (
    <section className="w-full bg-white">
      {/* Centered Heading & Intro */}
      <div className="px-6 pt-14 pb-10 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
            {data.heading}
          </h2>

          <p className="mt-5 text-left text-xs leading-relaxed text-gray-700 sm:text-[13.5px]">
            {data.intro.prefix}
            <strong className="font-semibold text-gray-900">
              {data.intro.bold[0]}
            </strong>
            {data.intro.suffix}
          </p>
        </div>
      </div>

      {/* Alternating Image/Text Bands */}
      <div className="flex flex-col gap-1">
        <div className="grid w-full grid-cols-1 items-start lg:grid-cols-12">
          {data.firstBand.imageSide === "left" ? (
            <>
              {firstImageEl}
              {firstTextEl}
            </>
          ) : (
            <>
              {firstTextEl}
              {firstImageEl}
            </>
          )}
        </div>

        {data.bands.map((band) => {
          const imageEl = (
            <div className="lg:col-span-6">
              <img
                src={band.image.src}
                alt={band.image.alt}
                loading="lazy"
                className="block h-full min-h-[300px] w-full object-cover"
              />
            </div>
          );

          const textEl = <BandTextColumn band={band} />;

          return (
            <div
              key={band.id}
              className={`grid w-full grid-cols-1 lg:grid-cols-12 ${
                band.align === "top" ? "items-start" : ""
              }`}
            >
              {band.imageSide === "left" ? (
                <>
                  {imageEl}
                  {textEl}
                </>
              ) : (
                <>
                  {textEl}
                  {imageEl}
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
