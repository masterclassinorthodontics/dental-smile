import React from "react";

const DEFAULT_IMAGES = [
  {
    src: "https://www.missionsmile.net/wp-content/uploads/2025/10/root-canal-specialist-near-me-in-kolkata-768x512-1.webp",
    alt: "Dentist pointing at a panoramic dental X-ray",
  },
  {
    src: "https://www.missionsmile.net/wp-content/uploads/2025/10/top-dentists-for-root-canal-kolkata-1536x1024-1.webp",
    alt: "Dentist holding an OPG dental X-ray film",
  },
];

const DEFAULT_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Mission+Smile+Invisalign+Orthodontic+Dental+Clinic,+38E,+Garcha+Road,+Ballygunge,+Kolkata&output=embed";

export default function RootCanalContactSection({
  images = DEFAULT_IMAGES,
  heading = "Contact us for more details",
  mapEmbedUrl = DEFAULT_MAP_EMBED_URL,
  mapTitle = "Mission Smile Invisalign Orthodontic Dental Clinic Location",
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* Top Two-Image Row */}
        <div className="grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2">
          {images.map((image, idx) => (
            <div
              key={idx}
              className="overflow-hidden bg-gray-100"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="block aspect-[16/10] w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Heading + Google Map */}
        <div className="mt-10 sm:mt-12">
          <h2 className="text-2xl font-normal tracking-tight text-gray-900 sm:text-[28px]">
            {heading}
          </h2>

          <div className="mt-5 w-full overflow-hidden border border-gray-200 bg-gray-100">
            <iframe
              src={mapEmbedUrl}
              title={mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-[300px] w-full border-0 sm:h-[340px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
