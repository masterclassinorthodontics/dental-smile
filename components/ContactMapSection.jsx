"use client";

const DEFAULT_MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.4297248524504!2d88.36485669999999!3d22.525569800000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0276d7abd3d339%3A0xab4e8d28e6ebeae8!2sMission%20Smile%20Invisalign%20Orthodontic%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1798116264905!5m2!1sen!2sin";

export default function ContactMapSection({
  heading = "Contact us for more details",
  description = "Ready to achieve the smile of your dreams? Contact us today to schedule a consultation or learn more about our comprehensive dental crown services in Kolkata. Our friendly team is here to answer your questions and guide you on your journey to optimal oral health and a radiant smile.",
  mapSrc = DEFAULT_MAP_SRC,
  mapTitle = "Mission Smile Invisalign Orthodontic Dental Clinic Location Map",
}) {
  return (
    <section className="w-full bg-white py-12 sm:py-6 px-4 sm:px-6 lg:px-10">
      <div className="max-w-5xl mx-auto">
        {/* Heading & Intro */}
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-[24px] font-semibold text-[#1F205E] tracking-tight">
            {heading}
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-left">
            {description}
          </p>
        </div>

        {/* Embedded Google Map */}
        <div className="mt-8 w-full h-[300px] sm:h-[360px] lg:h-[400px] overflow-hidden bg-[#EEF3F7] border border-[#E5E7EB]">
          <iframe
            src={mapSrc}
            title={mapTitle}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
