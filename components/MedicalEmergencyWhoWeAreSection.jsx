import React from "react";

const DEFAULT_EMERGENCY_WHO_WE_ARE = {
  whoWeAre: {
    heading: "Who We Are",
    description:
      "Mission Smile Dental Centre is one of the leading dental clinics, trusted by thousands of people. We are ranked among the top three names in Kolkata and among the top seven dental clinics in Eastern India. Started our journey more than 15 years back, we have committed ever since to deliver patients the best possible dental treatments and a remarkable experience. Today, Mission Smile Dental Centre has fortified an indomitable market position, owing to our end-to-end dental care and a large team of experienced professionals.",
  },
  contactUs: {
    heading: "Contact Us",
    beforeContactLink:
      "So, sign up for one of the best medical emergency management courses in Kolkata and prepare yourself to deal with difficult times. You might never have to deal with medical emergencies. But, in case if you do, you should be in position tosave someone’s life. For more information, please ",
    contactLinkLabel: "contact us",
    contactLinkHref: "/contact",
    afterContactLink: ", Reach out to us via ",
    emailLabel: "email",
    emailHref: "mailto:msdckolkata@gmail.com",
    phonePrefix: "call ",
    phoneLabel: "(033 2486 4395)",
    phoneHref: "tel:+913324864395",
  },
  gallery: [
    {
      id: "emergency-gallery-1",
      src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1482130162DSCN3629-3.webp",
      alt: "Medical emergency training session with students and equipment",
    },
    {
      id: "emergency-gallery-2",
      src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1482130133DSCN3600-3.webp",
      alt: "Faculty and delegates discussing emergency care materials",
    },
    {
      id: "emergency-gallery-3",
      src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1482129937DSCN3587-3.webp",
      alt: "Team showcase with emergency response kit at event",
    },
    {
        id: "emergency-gallery-4",
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1482130344DSCN3583-3.webp",
        alt: "",
    },
    {
        id: "emergency-gallery-5",
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1482130316DSCN3636-3.webp",
        alt: "",
    },
    {
        id: "emergency-gallery-6",
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1482130261DSCN3637-3.webp",
        alt: "",
    },
    {
        id: "emergency-gallery-7",
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1482130224DSCN3631-3.webp",
        alt: "",
    },
    {
        id: "emergency-gallery-8",
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1482130183DSCN3630-3.webp",
        alt: "",
    },
    {
        id: "emergency-gallery-9",
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1482130405DSCN3639-3.webp",
        alt: "",
    },
    {
        id: "emergency-gallety-10",
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1482130369DSCN3638-3.webp",
        alt: "",
    }
  ],
};

export default function MedicalEmergencyWhoWeAreSection({
  data = DEFAULT_EMERGENCY_WHO_WE_ARE,
}) {
  return (
    <section
      id="emergency-who-we-are"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-8xl px-6 sm:px-10">
        {/* Who We Are */}
        <div className="space-y-3 text-center">
          <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
            {data.whoWeAre.heading}
          </h2>
          <p className="mx-auto max-w-7xl text-[13.5px] leading-relaxed text-gray-800 sm:text-[16px]">
            {data.whoWeAre.description}
          </p>
        </div>

        {/* Contact Us */}
        <div className="mt-10 space-y-3 text-center">
          <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
            {data.contactUs.heading}
          </h2>
          <p className="mx-auto max-w-7xl text-[13.5px] leading-relaxed text-gray-800 sm:text-[16px]">
            {data.contactUs.beforeContactLink}
            <a
              href={data.contactUs.contactLinkHref}
              className="text-[#0069BD] hover:underline"
            >
              {data.contactUs.contactLinkLabel}
            </a>
            {data.contactUs.afterContactLink}
            <a
              href={data.contactUs.emailHref}
              className="text-[#0069BD] hover:underline"
            >
              {data.contactUs.emailLabel}
            </a>{" "}
            or {data.contactUs.phonePrefix}
            <a
              href={data.contactUs.phoneHref}
              className="font-semibold text-[#1d2d5c] hover:underline"
            >
              {data.contactUs.phoneLabel}
            </a>
          </p>
        </div>

        {/* Auto-Wrapping 3-Column Photo Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.gallery.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden bg-gray-100 shadow-sm"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
