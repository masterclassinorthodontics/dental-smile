import React from "react";

const DEFAULT_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Mission+Smile+Invisalign+Orthodontic+Dental+Clinic,+38E,+Garcha+Road,+Ballygunge,+Kolkata&output=embed";

export default function TeethStainAppointmentSection({
  heading = "Book an Appointment:",
  phone = "033-2486-4395",
  mapEmbedUrl = DEFAULT_MAP_EMBED_URL,
  mapTitle = "Mission Smile Invisalign Orthodontic Dental Clinic Location",
}) {
  const telHref = `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <section className="w-full bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Heading with clickable phone number */}
        <h2 className="text-2xl font-light tracking-tight text-gray-900 sm:text-[28px]">
          {heading}{" "}
          <a
            href={telHref}
            className="transition-colors hover:text-[#1d2d5c]"
          >
            {phone}
          </a>
        </h2>

        {/* Google Map Embed */}
        <div className="mt-4 w-full overflow-hidden border border-gray-200 bg-gray-100">
          <iframe
            src={mapEmbedUrl}
            title={mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[280px] w-full border-0 sm:h-[320px]"
          />
        </div>
      </div>
    </section>
  );
}
