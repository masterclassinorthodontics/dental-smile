"use client";

import Link from "next/link";

export default function EmergencyBannerSection({
  ctaHref = "/contact/",
  ctaLabel = "GET EMERGENCY",
  iconSrc = "/images/emergency_teeth.png", // Replace with your image path or static import
  iconAlt = "Emergency dental care shield",
}) {
  return (
    <section className="w-full bg-[#F1F6FA] py-10 sm:py-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        {/* Left: Image (SVG removed) */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center">
          <img
            src={iconSrc}
            alt={iconAlt}
            className="w-full h-full object-contain"
            loading="lazy"
          />
        </div>

        {/* Middle: Centered Heading */}
        <div className="flex-1 flex items-center justify-center text-left px-2">
          <h2 className="text-xl sm:text-2xl lg:text-[22px] font-light text-[#2B2E33] leading-snug max-w-2xl">
            We are dedicated to giving each of our patients the healthy smile they deserve!
          </h2>
        </div>

        {/* Right: CTA Button */}
        <Link
          href={ctaHref}
          className="shrink-0 inline-flex items-center justify-center bg-[#24A1DE] hover:bg-[#000000] text-white text-xs sm:text-[13px] font-medium tracking-wider uppercase px-7 py-4 transition-colors"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
