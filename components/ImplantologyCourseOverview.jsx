import React from "react";

const DEFAULT_COURSE_OVERVIEW = {
  heading: "Advance Your Dental Career With Dental Implant Course",
  resumeLabel: "Mail Your Resume Here:",
  resumeEmail: "msdckolkata@gmail.com",
  paragraphs: [
    {
      text: "Improve your professional profile by adding the prestigious certification of an implantologist to your portfolio. At Mission Smile Dental Centre, we proudly offer the most comprehensive and best implantology courses in Kolkata comprehensively designed to shape the next generation of dental professionals. Our dental implant training course equips you with the skills to provide superior oral care and bestow patients with their dream smiles.",
      linkText: "best implantology courses in Kolkata",
      linkHref: "#implantology-details",
    },
    {
      text: "Our faculty and facility serves as the perfect backdrop for our intensive hands on dental implant course in Kolkata. Here, our expert team of seasoned implantologists provides expert hands-on training, making sure you gain practical experience alongside theoretical knowledge. Whether you’re a recent graduate or an experienced practitioner looking to specialize, our implant training courses offer the perfect blend of innovation and expertise.",
    },
    {
      text: "If you’re aspiring to focus on implantology and establish yourself as a specialist in this rapidly growing field, let Mission Smile Dental Centre be your guiding light.",
    },
  ],
  overviewHeading: "Implantology Training - Course Overview",
  overviewIntro:
    "Our dental implant courses 2026 are designed to cater to various skill levels and learning preferences. Here’s what you can expect:",
  highlights: [
    {
      label: "Foundational Theory:",
      text: "Dive deep into the principles of implantology",
    },
    {
      label: "Advanced Techniques:",
      text: "Learn about immediate loading, bone grafting, and sinus lift procedure",
    },
    {
      label: "Case Studies:",
      text: "Analyze real-world scenarios to enhance your decision-making skills",
    },
    {
      label: "Live Demonstrations:",
      text: "Observe expert implantologists in action",
    },
  ],
  image: {
    src: "https://www.missionsmile.net/wp-content/uploads/2026/08/dental-implant-course-in-kolkata.webp",
    alt: "Hands-on dental implant training at Mission Smile Dental Centre",
  },
};

function renderParagraphWithLink(item) {
  if (!item.linkText) return item.text;
  const parts = item.text.split(item.linkText);
  if (parts.length === 1) return item.text;

  return (
    <>
      {parts[0]}
      <a
        href={item.linkHref || "#"}
        className="text-[#0069BD] underline-offset-2 hover:underline"
      >
        {item.linkText}
      </a>
      {parts.slice(1).join(item.linkText)}
    </>
  );
}

export default function ImplantologyCourseOverviewSection({
  data = DEFAULT_COURSE_OVERVIEW,
}) {
  return (
    <section
      id="implantology-details"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="px-6 sm:px-4">
        {/* Centered Main Heading */}
        <h2 className="mx-auto max-w-5xl text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[34px]">
          {data.heading}
        </h2>

        {/* Resume Contact Line */}
        <p className="mt-7 text-lg font-bold text-[#1d2d5c] sm:text-xl">
          {data.resumeLabel}{" "}
          <a
            href={`mailto:${data.resumeEmail}`}
            className="text-[#0069BD] hover:underline"
          >
            {data.resumeEmail}
          </a>
        </p>

        {/* Intro Paragraphs */}
        <div className="mt-4 space-y-4 text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
          {data.paragraphs.map((item, idx) => (
            <p key={idx}>{renderParagraphWithLink(item)}</p>
          ))}
        </div>

        {/* Bottom 2-Column Split: Course Overview + Image */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-3 lg:col-span-6">
            <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-2xl">
              {data.overviewHeading}
            </h3>

            <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
              {data.overviewIntro}
            </p>

            <ul className="space-y-2 pt-1 text-[13.5px] text-gray-800 sm:text-[14.5px]">
              {data.highlights.map((item) => (
                <li key={item.label} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1 text-xs leading-none text-[#1d2d5c]"
                  >
                    ★
                  </span>
                  <span>
                    <strong className="font-semibold text-gray-900">
                      {item.label}
                    </strong>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden bg-gray-100 shadow-sm">
              <img
                src={data.image.src}
                alt={data.image.alt}
                className="aspect-[10/12] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
