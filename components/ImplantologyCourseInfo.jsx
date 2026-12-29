import React from "react";

const DEFAULT_COURSE_DETAILS = {
  whoShouldDo: {
    heading: "Who Should Do Implantology Or Dental Implant Courses 2026",
    paragraphs: [
      {
        text: "Our comprehensive dental implant training is suited for a diverse group of dental professionals. General dentists wishing to expand their services can benefit greatly from our hands-on dental implant course, which provides practical experience with implant operations. Our advanced implant placement courses are ideal for periodontists and oral surgeons looking to improve their skills.",
      },
      {
        text: "Recent dental school graduates will find our dental implant training programs essential in launching their careers in this profitable sector.",
      },
      {
        text: "Experienced practitioners looking to stay current with the latest procedures will appreciate our cutting-edge implant training courses.",
      },
      {
        text: "Dentists, periodontists, and oral and maxillofacial surgeons can all execute dental implants, but becoming a skilled implantologist requires specific training. Our course is specifically designed to give this important instruction, making it one of the top dental implant courses available.",
        links: [
          { label: "maxillofacial surgeons", href: "#implantology-details" },
        ],
      },
      {
        text: "Medical students who want to concentrate in implantology should definitely consider our curriculum. Additionally, practicing professionals, ranging from general dentists to prosthodontists, can improve their qualifications and expertise by enrolling in our course. Whether you’re re new to implantology or want to improve your current skills, our course provides the knowledge and hands-on experience you need to succeed in this area.",
        links: [{ label: "prosthodontists", href: "#implantology-details" }],
      },
    ],
  },
  whoWeAre: {
    heading: "Who We Are",
    paragraphs: [
      {
        text: "Mission Smile Dental Centre is one of the leading dental clinics in Kolkata. We are ranked among the top three names in the city and in the top seven in Eastern India. For more than 23 years, we have helped thousands of patients with not just great dental care but also an exceptional experience. We have advanced infrastructure that packs best-in-class facilities and equipment, enabling us to offer a wide range of dental services and satisfying results.",
        links: [
          { label: "leading dental clinics in Kolkata", href: "/clinics" },
        ],
      },
    ],
  },
  handsOnTraining: {
    heading: "Hands-on Training: The Cornerstone of Our Course",
    intro:
      "At the heart of our dental implant training is our commitment to practical, hands-on learning. Our hands on dental implant course allows you to:",
    items: [
      "Practice on state-of-the-art simulators",
      "Perform implant placements under expert supervision",
      "Master the art of implant restoration",
      "Gain confidence in handling various implant systems",
    ],
  },
  whyChooseUs: {
    heading: "Best Implant Courses: Why Professionals Choose Us",
    intro:
      "Dentists and specialists worldwide recognize our programs as among the best implant courses available. Here’s why:",
    items: [
      "Comprehensive coverage of both surgical and prosthetic aspects",
      "Integration of digital workflows in implant dentistry",
      "Focus on managing complications and ensuring long-term success",
      "Networking opportunities with peers and industry leaders",
    ],
  },
  contact: {
    heading: "Contact Us",
    description:
      "For more information on one of the best implantology courses in Kolkata, feel free to contact us. You can call us, email us, or reach one of our clinics.",
    mailLabel: "Mail us",
    mailHref: "mailto:msdckolkata@gmail.com",
    addressLine:
      "Visit the Ballygunge branch of Mission Smile Dental Centre: 38E Garcha Road, Kolkata-700019",
    contactPagePrompt: "Check out the contact page for more information",
    contactPageLinkText: "Click Here",
    contactPageHref: "/contact",
    galleryLabel: "EXPLORE OUR DENTAL IMPLANT TRAINING GALLERY",
    galleryHref: "#implantology-gallery",
  },
};

function renderParagraphWithLinks(paragraph) {
  const { text, links = [] } = paragraph;
  if (!links.length) return text;

  const labels = links.map((l) => l.label);
  const escaped = labels.map((s) =>
    s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const regex = new RegExp(`(${escaped.join("|")})`, "g");

  return text.split(regex).map((part, idx) => {
    const matched = links.find((l) => l.label === part);
    if (matched) {
      return (
        <a
          key={idx}
          href={matched.href}
          className="text-[#0069BD] underline-offset-2 hover:underline"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function ImplantologyCourseInfoSection({
  data = DEFAULT_COURSE_DETAILS,
  onGalleryClick,
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="px-6 sm:px-10 space-y-12">
        {/* Who Should Do Implantology */}
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[28px]">
            {data.whoShouldDo.heading}
          </h2>

          <div className="mx-auto max-w-7xl space-y-3 text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
            {data.whoShouldDo.paragraphs.map((p, idx) => (
              <p key={idx}>{renderParagraphWithLinks(p)}</p>
            ))}
          </div>
        </div>

        {/* Who We Are */}
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[34px]">
            {data.whoWeAre.heading}
          </h2>

          <div className="mx-auto max-w-7xl space-y-3 text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
            {data.whoWeAre.paragraphs.map((p, idx) => (
              <p key={idx}>{renderParagraphWithLinks(p)}</p>
            ))}
          </div>
        </div>

        {/* Hands-on Training */}
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[28px]">
            {data.handsOnTraining.heading}
          </h2>

          <p className="mx-auto max-w-7xl text-[13.5px] italic leading-relaxed text-gray-800 sm:text-[14.5px]">
            {data.handsOnTraining.intro}
          </p>

          <ul className="space-y-2 text-[13.5px] italic text-gray-800 sm:text-[14.5px]">
            {data.handsOnTraining.items.map((item) => (
              <li key={item}>– {item}</li>
            ))}
          </ul>
        </div>

        {/* Best Implant Courses: Why Professionals Choose Us */}
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[28px]">
            {data.whyChooseUs.heading}
          </h2>

          <p className="mx-auto max-w-5xl text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
            {data.whyChooseUs.intro}
          </p>

          <ul className="space-y-2 text-[13.5px] text-gray-800 sm:text-[14.5px]">
            {data.whyChooseUs.items.map((item) => (
              <li key={item}>– {item}</li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[34px]">
            {data.contact.heading}
          </h2>

          <p className="mx-auto max-w-4xl text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
            {data.contact.description}
          </p>

          <div className="space-y-2.5 pt-1">
            <a
              href={data.contact.mailHref}
              className="inline-block text-xl font-bold text-[#00a8e8] hover:underline sm:text-2xl"
            >
              {data.contact.mailLabel}
            </a>

            <p className="text-[14px] text-gray-800 sm:text-[15.5px]">
              {data.contact.addressLine}
            </p>
          </div>

          <div className="space-y-1 pt-2">
            <p className="text-[14px] text-gray-800 sm:text-[15.5px]">
              {data.contact.contactPagePrompt}
            </p>
            <a
              href={data.contact.contactPageHref}
              className="inline-block text-base font-bold text-[#00a8e8] hover:underline sm:text-lg"
            >
              {data.contact.contactPageLinkText}
            </a>
          </div>

          <div className="pt-4">
            <a
              href={data.contact.galleryHref}
              onClick={onGalleryClick}
              className="inline-block text-lg font-bold tracking-wide text-[#1d2d5c] hover:underline sm:text-2xl"
            >
              {data.contact.galleryLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
