import React from "react";

const DEFAULT_CLEAR_ALIGNERS = {
  heading:
    "Clear Aligners in Kolkata – The Most Advanced Way to Straighten Your Teeth",
  introParagraphs: [
    "Clear Aligners are a modern, comfortable, and nearly invisible way to straighten your teeth without the hassle of metal braces. At Mission Smile Dental Centre, Kolkata, we specialise in customised clear aligner treatments designed using 3D digital scans, AI-driven planning, and clinically proven orthodontic techniques.",
    "Whether you want to correct crowding, spacing, bite problems, or simply enhance your smile, clear aligners offer an effortless and aesthetic solution.",
  ],
  bands: [
    {
      id: "what-are-clear-aligners",
      imageSide: "right",
      align: "center",
      heading: "What Are Clear Aligners?",
      intro:
        "Clear aligners are transparent, removable plastic trays that gently move your teeth into perfect alignment. Unlike braces, they:",
      bullets: [
        "Have no wires or brackets",
        "Offer zero food restrictions",
        "Are comfortable and irritation-free",
        "Allow easy cleaning and maintenance",
        "Provide predictable results with digital planning",
      ],
      closing:
        "Clear aligners are ideal for teens, adults, working professionals, brides & grooms, and anyone who wants a discreet orthodontic option.",
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/Clear-Aligners-Kolkata-1024x683-1.webp",
        alt: "Close-up of clear orthodontic aligner tray held in hand",
      },
    },
    {
      id: "why-choose-clear-aligners",
      imageSide: "left",
      align: "center",
      heading:
        "Why Choose Clear Aligners at Mission Smile Dental Centre?",
      intro:
        "Mission Smile is one of the leading centres in Eastern India for clear aligners and invisible orthodontic treatments. Here's what sets us apart:",
      subsections: [
        {
          title: "Expert Orthodontist with 25+ Years of Experience",
          descriptionPrefix: "Treatment is supervised by ",
          linkText: "Prof. Dr. Angshuman Bhattacharya",
          descriptionSuffix:
            ", Platinum Invisalign Provider and specialist in complex aligner cases.",
        },
        {
          title: "Advanced Digital Workflow",
          bullets: [
            "iTero / 3D scans",
            "CBCT-guided planning",
            "AI-assisted tooth movement prediction",
            "In-house orthodontic lab for perfect precision",
          ],
        },
        {
          title: "Comfortable, Aesthetic & Lifestyle-Friendly",
          description:
            "Clear aligners blend seamlessly with your daily routine—speak normally, smile confidently, and remove them when eating.",
        },
        {
          title: "Suitable for Simple to Complex Cases",
          intro: "We treat:",
          bullets: [
            "Crooked / crowded teeth",
            "Gaps between teeth",
            "Deep bite, open bite, crossbite",
            "Midline correction",
            "Smile enhancement & facial aesthetics",
          ],
        },
      ],
      image: {
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/professional-showing-dental-clear-aligners-2022-01-17-15-54-49-utc-1024x657-1.webp",
        alt: "Clear aligner trays arranged in a heart shape",
      },
    },
  ],
};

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

      {band.subsections && (
        <div className="mt-4 space-y-3.5 text-[13.5px] leading-relaxed text-gray-800">
          {band.subsections.map((sub) => (
            <div key={sub.title}>
              <h4 className="text-base font-bold text-[#1d2d5c] sm:text-[17px]">
                {sub.title}
              </h4>

              {sub.linkText ? (
                <p className="mt-1 text-gray-700">
                  {sub.descriptionPrefix}
                  <a
                    href="#reach-out"
                    className="font-semibold text-[#2ca7e0] hover:underline"
                  >
                    {sub.linkText}
                  </a>
                  {sub.descriptionSuffix}
                </p>
              ) : (
                sub.description && (
                  <p className="mt-1 text-gray-700">{sub.description}</p>
                )
              )}

              {sub.intro && <p className="mt-1 text-gray-800">{sub.intro}</p>}

              {sub.bullets && (
                <ul className="mt-1.5 space-y-1 text-gray-800">
                  {sub.bullets.map((bullet) => (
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
            </div>
          ))}
        </div>
      )}

      {band.closing && (
        <p className="mt-4 text-[13.5px] leading-relaxed text-gray-800">
          {band.closing}
        </p>
      )}
    </div>
  );
}

export default function ClearAlignerDetailSection({
  data = DEFAULT_CLEAR_ALIGNERS,
}) {
  return (
    <section className="w-full bg-white">
      {/* Centered Heading & Intro */}
      <div className="px-6 pt-14 pb-10 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
            {data.heading}
          </h2>

          <div className="mt-5 space-y-2.5 text-left text-xs leading-relaxed text-gray-700 sm:text-[13.5px]">
            {data.introParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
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
