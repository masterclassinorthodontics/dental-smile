import React from "react";

const DEFAULT_BEST_ORTHODONTIST = {
  heading:
    "Best Orthodontist in Kolkata – Advanced Braces & Aligners at Mission Smile Dental Centre",
  intro: {
    prefix: "If you are searching for the ",
    bold1: "best orthodontist in Kolkata",
    middle1:
      ", Mission Smile Dental Centre offers world class orthodontic care led by ",
    linkText: "Professor Dr. Angshuman Bhattacharya",
    linkHref: "#reach-out",
    middle2:
      ", one of Eastern India's most respected and experienced orthodontic specialists. With over ",
    bold2: "25 years of clinical expertise",
    middle3: ", international training from ",
    bold3: "AIIMS New Delhi",
    middle4: " and ",
    bold4: "Manipal",
    middle5: ", and recognition as a ",
    bold5: "Platinum Invisalign Provider",
    suffix:
      ", Dr. Angshuman is trusted by thousands of patients for advanced braces and clear aligner treatments.",
  },
  bands: [
    {
      id: "leading-centre",
      imageSide: "right",
      align: "top",
      heading: "Why Mission Smile Is Kolkata's Leading Orthodontic Centre",
      bullets: [
        { text: "25+ years of orthodontic excellence", bold: ["25+ years"] },
        {
          text: "Expert in metal braces, ceramic braces, Damon system, lingual braces & Invisalign",
        },
        {
          text: "Specialised treatment for crowding, spacing, bite correction & facial aesthetics",
        },
        { text: "CBCT-guided diagnosis for precise planning" },
        {
          text: "In-house orthodontic laboratory for faster, customised results",
        },
        {
          text: "Comfortable, painless, and fully digital orthodontic experience",
        },
        {
          text: "Individualised treatment plans designed for children, teens, and adults",
        },
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/08/best-orthodontist-in-kolkata.jpg",
        alt: "Why Mission Smile Is Kolkata's Leading Orthodontic Centre infographic",
      },
    },
    {
      id: "clear-aligners",
      imageSide: "left",
      align: "top",
      heading: "Clear Aligners & Invisalign in Kolkata",
      intro: "Mission Smile is a pioneer in clear aligner therapy, offering:",
      introBold: ["clear aligner therapy"],
      bullets: [
        {
          text: "Invisalign treatments using SmartTrack® technology",
          bold: ["SmartTrack® technology"],
        },
        { text: "3D planning for predictable results" },
        {
          text: "Aesthetic, removable, and comfortable orthodontic solutions",
        },
        {
          text: "Complex case management under a highly experienced orthodontist",
        },
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/08/orthodontists-treatment-in-kolkata.jpg",
        alt: "Patient smiling with orthodontist and 3D digital scan screen",
      },
    },
    {
      id: "why-patients-choose",
      imageSide: "right",
      align: "top",
      heading: "Why Patients Choose Us",
      intro: "Patients from India and abroad rely on Mission Smile for:",
      bullets: [
        { text: "Accurate diagnosis" },
        { text: "Ethical treatment planning" },
        { text: "Modern facilities with 6 private operatories" },
        { text: "World-class sterilisation and safety protocols" },
        { text: "Warm, patient-friendly care" },
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/08/top-orthodontist-in-kolkata.jpg",
        alt: "Doctor reviewing dental scan with smiling patient at Mission Smile",
      },
    },
    {
      id: "transform-smile",
      imageSide: "left",
      align: "top",
      heading: "Transform Your Smile with the Best Orthodontist in Kolkata",
      paragraphs: [
        {
          text: "Whether you need braces for your child, cosmetic orthodontics for yourself, or invisible braces for a discreet transformation, Mission Smile Dental Centre provides a comprehensive range of orthodontic solutions with assured comfort and long-term stability.",
          bold: ["invisible braces"],
        },
        {
          text: "Book an appointment with Kolkata's leading orthodontist today.",
          bold: ["Kolkata's leading orthodontist"],
          allBold: true,
        },
        {
          text: "We say and believe:",
          allBold: true,
        },
        {
          text: "Your smile is ours too..",
          allBold: true,
        },
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/08/experienced-orthodontist-in-kolkata.jpg",
        alt: "Orthodontist consulting with a smiling patient in dental chair",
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
              <span>{renderBoldSegments(bullet.text, bullet.bold)}</span>
            </li>
          ))}
        </ul>
      )}

      {band.paragraphs && (
        <div className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-gray-800">
          {band.paragraphs.map((item, idx) => (
            <p
              key={idx}
              className={item.allBold ? "font-semibold text-gray-900" : ""}
            >
              {item.allBold
                ? item.text
                : renderBoldSegments(item.text, item.bold)}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default function BestOrthodontistSection({
  data = DEFAULT_BEST_ORTHODONTIST,
}) {
  const { intro } = data;

  return (
    <section className="w-full bg-white">
      {/* Centered Heading & Intro */}
      <div className="px-6 pt-14 pb-10 sm:px-4">
        <div className="mx-auto w-full">
          <h2 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
            {data.heading}
          </h2>

          <p className="mt-5 text-left text-xs leading-relaxed text-gray-700 sm:text-[13.5px]">
            {intro.prefix}
            <strong className="font-semibold text-gray-900">
              {intro.bold1}
            </strong>
            {intro.middle1}
            <a
              href={intro.linkHref}
              className="font-semibold text-[#2ca7e0] hover:underline"
            >
              {intro.linkText}
            </a>
            {intro.middle2}
            <strong className="font-semibold text-gray-900">
              {intro.bold2}
            </strong>
            {intro.middle3}
            <strong className="font-semibold text-gray-900">
              {intro.bold3}
            </strong>
            {intro.middle4}
            <strong className="font-semibold text-gray-900">
              {intro.bold4}
            </strong>
            {intro.middle5}
            <strong className="font-semibold text-gray-900">
              {intro.bold5}
            </strong>
            {intro.suffix}
          </p>
        </div>
      </div>

      {/* Alternating Image/Text Bands */}
      <div className="flex flex-col gap-1">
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
