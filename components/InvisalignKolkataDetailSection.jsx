import React from "react";

const DEFAULT_INVISALIGN = {
  heading:
    "Invisalign Treatment in Kolkata: Advanced Teeth Straightening by Expert Orthodontists",
  introParagraphs: [
    {
      prefix: "If you're looking for Invisalign in Kolkata, Mission Smile Dental Centre offers one of the most advanced and trusted clear aligner treatments in Eastern India. Led by ",
      linkText: "Prof. Dr. Angshuman Bhattacharya",
      suffix:
        ", a Platinum Invisalign Provider with 25+ years of orthodontic experience, we deliver precise, comfortable and highly aesthetic smile transformations for adults and teens.",
    },
    {
      prefix: "Invisalign uses ",
      bold: ["SmartTrack® material"],
      middle: ", 3D digital scans, and AI-enhanced planning to straighten teeth ",
      boldEnd: "without metal braces",
      suffix:
        ", giving you a beautiful smile with unmatched comfort and flexibility.",
    },
  ],
  bands: [
    {
      id: "popular-system",
      imageSide: "right",
      align: "center",
      heading: "What Makes Invisalign the Most Popular Clear Aligner System?",
      bullets: [
        "Virtually invisible – no wires or brackets",
        "Removable – eat normally, brush normally, live freely",
        "Comfortable – smooth, custom-fit aligners",
        "Faster results with digital planning",
        "Predictable tooth movement using AI-powered ClinCheck",
        "Suitable for crowding, spacing, crossbite, deep bite, open bite & smile correction.",
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/09/invisalign-aligners-kolkata.jpg",
        alt: "Orthodontist fitting clear Invisalign aligner on a smiling patient",
      },
    },
    {
      id: "why-choose",
      imageSide: "left",
      align: "center",
      heading:
        "Why Choose Mission Smile Dental Centre for Invisalign in Kolkata?",
      bullets: [
        "Platinum Invisalign Provider",
        "3D CBCT-guided orthodontic planning",
        "iTero digital scanning – no messy impressions",
        "Expert in complex and adult orthodontic cases",
        "In-house orthodontic lab ensures precision",
        "More than thousands of successful smile transformations",
      ],
      closing:
        "Dr. Angshuman is one of Kolkata's most experienced Invisalign practitioners, known for treating even difficult cases that many clinics avoid.",
      closingBold: ["Dr. Angshuman"],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/Invisalign-Aligner.webp",
        alt: "Smiling patient holding a clear aligner tray",
      },
    },
    {
      id: "cost",
      imageSide: "right",
      align: "top",
      heading: "Invisalign Cost in Kolkata – Transparent & Customised",
      intro: "The cost of Invisalign depends on:",
      bullets: [
        "Complexity of tooth movement",
        "Duration of treatment",
        "Number of aligners required",
      ],
      closing:
        "At Mission Smile, you receive a detailed treatment plan, exact timeline, and cost estimate before starting. Flexible payment options are available.",
      closingBold: [
        "detailed treatment plan, exact timeline, and cost estimate",
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/Invisalign-Provider.webp",
        alt: "Woman smiling while holding a clear orthodontic aligner",
      },
    },
    {
      id: "comparison",
      imageSide: "left",
      align: "center",
      heading: "Invisalign vs. Braces – Which Is Better?",
      table: {
        headers: ["Feature", "Invisalign", "Metal/Ceramic Braces"],
        rows: [
          ["Visibility", "Invisible", "Visible"],
          ["Comfort", "Very comfortable", "May cause irritation"],
          ["Eating", "Remove & eat freely", "Eating restrictions"],
          ["Cleaning", "Easy", "Difficult to clean"],
          ["Appointments", "Fewer visits", "More frequent"],
          ["Aesthetics", "Excellent", "Moderate"],
        ],
      },
      closing:
        "Invisalign offers flexibility and aesthetics, making it the first choice for students, professionals, brides, grooms, and public-facing individuals.",
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2026/09/invisalign-vs-braces.jpg",
        alt: "Invisalign vs Braces smile comparison at Mission Smile",
      },
    },
    {
      id: "international",
      imageSide: "right",
      align: "top",
      heading: "International Patients & Dental Tourism",
      intro: "We regularly treat patients from:",
      bullets: [
        "USA, UK, Australia, Bangladesh, Bhutan, Nepal, and GCC countries",
      ],
      closing:
        "who travel to Kolkata for affordable and world-class Invisalign treatment.",
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/dentist-assisting-patient-wear-invisible-braces.webp",
        alt: "Clinician checking clear aligner fit with international patient",
      },
    },
    {
      id: "start-journey",
      imageSide: "left",
      align: "top",
      heading: "Start Your Invisalign Journey Today",
      introLines: [
        "Your smile is unique—and so is your Invisalign plan.",
        "At Mission Smile Dental Centre, we ensure:",
      ],
      bullets: [
        "Safe, predictable, comfortable orthodontic care",
        "Advanced technology for best results",
        "Personalised smile design",
      ],
      closing:
        "Book a consultation today and begin your transformation with the most trusted Invisalign team in Kolkata",
      closingStrong: true,
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/Invisalign.webp",
        alt: "Patient holding transparent aligner between both hands",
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
          {band.intro}
        </p>
      )}

      {band.introLines && (
        <div className="mt-2.5 space-y-1 text-[13.5px] leading-relaxed text-gray-800">
          {band.introLines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      )}

      {band.bullets && (
        <ul className="mt-3 space-y-1.5 text-[13.5px] text-gray-800">
          {band.bullets.map((bullet) => (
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
      )}

      {band.table && (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse border border-gray-800 text-left text-[13px] text-gray-800">
            <thead>
              <tr>
                {band.table.headers.map((header) => (
                  <th
                    key={header}
                    className="border border-gray-800 px-3 py-2 font-semibold text-gray-900"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {band.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, idx) => (
                    <td
                      key={`${row[0]}-${idx}`}
                      className={`border border-gray-800 px-3 py-2 ${
                        idx === 0 ? "font-semibold text-gray-900" : ""
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {band.closing && (
        <p
          className={`mt-4 text-[13.5px] leading-relaxed ${
            band.closingStrong
              ? "font-semibold text-gray-900"
              : "text-gray-800"
          }`}
        >
          {band.closingStrong
            ? band.closing
            : renderBoldSegments(band.closing, band.closingBold)}
        </p>
      )}
    </div>
  );
}

export default function InvisalignKolkataDetailSection({
  data = DEFAULT_INVISALIGN,
}) {
  return (
    <section className="w-full bg-white">
      {/* Centered Heading & Intro */}
      <div className="px-6 pt-14 pb-10 sm:px-10">
        <div className="max-full">
          <h2 className="text-center max-w-5xl mx-auto text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
            {data.heading}
          </h2>

          <div className="mt-5 space-y-2.5 text-left text-xs leading-relaxed text-gray-700 sm:text-[13.5px]">
            <p>
              {data.introParagraphs[0].prefix}
              <a
                href="#reach-out"
                className="font-semibold text-[#2ca7e0] hover:underline"
              >
                {data.introParagraphs[0].linkText}
              </a>
              {data.introParagraphs[0].suffix}
            </p>
            <p>
              {data.introParagraphs[1].prefix}
              <strong className="font-semibold text-gray-900">
                {data.introParagraphs[1].bold[0]}
              </strong>
              {data.introParagraphs[1].middle}
              <strong className="font-semibold text-gray-900">
                {data.introParagraphs[1].boldEnd}
              </strong>
              {data.introParagraphs[1].suffix}
            </p>
          </div>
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
