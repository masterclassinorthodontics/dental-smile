"use client";

import Link from "next/link";

export default function CertificatesHeroBanner({
  title = "Our Certificates",
  bgImage = "https://www.missionsmile.net/wp-content/uploads/2025/09/our_mission_banner_img.webp",
  bgAlt = "Dr. Angshuman Bhattacharya receiving Invisalign certificate",
}) {
  return (
    <section className="relative w-full bg-white">
      {/* Full-width image wrapper with natural height (no crop, no blur, no side gaps) */}
      <div className="relative w-full">
        <img
          src={bgImage}
          alt={bgAlt}
          className="block w-full h-auto"
        />

        {/* Bottom Gradient Breadcrumb Bar */}
        <div className="absolute inset-x-0 bottom-[-20] z-20 px-4 sm:px-6 lg:px-10">
          <div className="max-w-5xl mx-auto bg-[linear-gradient(90deg,#0FC0D8_0%,#0BA6DB_100%)] text-white rounded-[8px] px-4 sm:px-6 py-3 sm:py-5.5 flex items-center justify-between gap-4 shadow-sm">
            <h1 className="text-sm sm:text-base font-medium tracking-wide">
              {title}
            </h1>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs sm:text-[13px] text-white/95 shrink-0"
            >
              <Link
                href="/"
                className="underline-offset-2 hover:underline transition-opacity hover:opacity-85"
              >
                Home
              </Link>
              <span aria-hidden="true">&gt;&gt;</span>
              <span className="font-medium">{title}</span>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
