import React from "react";

const DEFAULT_TRAVEL_DESK = {
  introParagraphs: [
    "From the moment you contact us until you return home with a healthy smile, our team is here to assist you every step of the way.",
    "Our Travel Desk Services",
  ],
  services: [
    {
      id: "pre-arrival",
      icon: "✈️",
      heading: "Pre-Arrival Assistance",
      bullets: [
        "Guidance on travel planning and best time to visit",
        "Support with medical documentation required for travel",
        "Help with visa-related information (where applicable)",
        "Personalized treatment scheduling before arrival",
      ],
    },
    {
      id: "accommodation",
      icon: "🏨",
      heading: "Accommodation Support",
      bullets: [
        "Recommendations for comfortable hotels near our clinics",
        "Assistance in choosing options that fit your budget and preferences",
        "Easy access to clinics for a hassle-free experience",
      ],
    },
    {
      id: "airport-transport",
      icon: "🚗",
      heading: "Airport Pickup & Local Transportation",
      bullets: [
        "Assistance with airport pickup arrangements",
        "Guidance for safe and reliable local transportation",
        "Convenient travel coordination between hotel and clinic",
      ],
    },
    {
      id: "appointment-coordination",
      icon: "🗓️",
      heading: "Appointment & Treatment Coordination",
      bullets: [
        "Efficient scheduling to minimize your stay duration",
        "Flexible appointment planning aligned with your travel dates",
        "Dedicated coordinator for international patients",
      ],
    },
    {
      id: "language-support",
      icon: "🌍",
      heading: "Language & Communication Support",
      bullets: [
        "English-speaking staff for clear communication",
        "Patient coordinators to assist throughout your treatment journey",
      ],
    },
    {
      id: "post-treatment",
      icon: "❤️",
      heading: "Post-Treatment & Aftercare Support",
      bullets: [
        "Recovery guidance and follow-up care instructions",
        "Support for post-treatment travel planning",
        "Ongoing assistance even after you return home",
      ],
    },
  ],
  whyChoose: {
    heading: "Why Choose Mission Smile’s Travel Desk?",
    bullets: [
      "Dedicated team experienced in assisting international patients",
      "Transparent communication and ethical guidance",
      "Personalized support tailored to your needs",
      "Comfortable, safe, and well-organized travel experience",
    ],
  },
  priority: {
    heading: "Your Comfort Is Our Priority",
    text: "Our Travel Desk ensures that international patients experience seamless coordination, genuine care, and peace of mind throughout their dental tourism journey. Kolkata’s warm hospitality, affordable accommodation, and excellent connectivity make it an ideal destination for dental care.",
    bold: ["seamless coordination, genuine care, and peace of mind"],
  },
  contact: {
    heading: "Plan Your Dental Visit with Confidence",
    whatsappLine:
      "Contact our International Patient Travel Desk today, Whatsapp number +91 8981222220",
    guidanceLine:
      "Get expert guidance and a personalized dental tourism plan at Mission Smile Dental Centre, Kolkata.",
    closingLine:
      "We look forward to welcoming you to India—and helping you return home with a confident, healthy smile.",
  },
};

function renderBoldSegments(text, segments = []) {
  if (!segments.length) return text;
  const escaped = segments.map((s) =>
    s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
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

export default function TravelDeskInfoSection({ data = DEFAULT_TRAVEL_DESK }) {
  return (
    <section className="w-full bg-white py-10 sm:py-14">
      <div className="px-6 sm:px-4">
        {/* Intro Lines */}
        <div className="space-y-3 text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
          {data.introParagraphs.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>

        {/* Centered Service Headings with Star Bullets */}
        <div className="mt-6 space-y-8">
          {data.services.map((service) => (
            <div key={service.id} className="space-y-3">
              <h3 className="flex items-center justify-center gap-2 text-center text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
                <span aria-hidden="true">{service.icon}</span>
                <span>{service.heading}</span>
              </h3>

              <ul className="space-y-1.5 text-[13.5px] text-gray-800 sm:text-[14.5px]">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1 text-xs leading-none text-[#1d2d5c]"
                    >
                      ★
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Why Choose Mission Smile's Travel Desk? */}
        <div className="mt-10 space-y-3">
          <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
            {data.whyChoose.heading}
          </h3>

          <ul className="space-y-1.5 text-[13.5px] text-gray-800 sm:text-[14.5px]">
            {data.whyChoose.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1 text-xs leading-none text-[#1d2d5c]"
                >
                  ★
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Your Comfort Is Our Priority */}
        <div className="mt-8 space-y-3">
          <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
            {data.priority.heading}
          </h3>

          <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
            {renderBoldSegments(data.priority.text, data.priority.bold)}
          </p>
        </div>

        {/* Plan Your Dental Visit with Confidence */}
        <div className="mt-8 space-y-3">
          <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
            {data.contact.heading}
          </h3>

          <div className="space-y-1.5 text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
            <p className="flex items-start gap-2 font-semibold text-gray-900">
              <span aria-hidden="true" className="text-base leading-none">
                📩
              </span>
              <span>{data.contact.whatsappLine}</span>
            </p>

            <p className="flex items-start gap-2">
              <span aria-hidden="true" className="text-base leading-none">
                📞
              </span>
              <span>{data.contact.guidanceLine}</span>
            </p>
          </div>

          <p className="pt-1 text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
            {data.contact.closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
