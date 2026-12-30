"use client";

import Link from "next/link";

export default function ContactHeroBanner({
  title = "Contact",
  bgImage = "https://www.missionsmile.net/wp-content/uploads/2025/09/our_mission_banner_img.webp",
  bgAlt = "Our Team banner",
}) {
  return (
    <section className="relative w-full bg-white pb-10 sm:pb-12">
      {/* Height lives on this wrapper so bottom-0 always matches the image edge */}
      <div className="relative h-[300px] w-full sm:h-[300px] md:h-auto">
        <img
          src={bgImage}
          alt={bgAlt}
          className="block h-full w-full object-cover object-center md:h-auto"
        />

        {/* 50% inside / 50% outside bottom edge across all viewports */}
        <div className="absolute inset-x-0 bottom-0 z-20 translate-y-1/2 px-6 sm:px-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-[8px] bg-[linear-gradient(#7ad4f8_10%,#12dbd4_150%)] px-4 py-3 text-white shadow-sm sm:px-6 sm:py-[22px]">
            <h1 className="text-sm font-medium tracking-wide sm:text-base">
              {title}
            </h1>

            <nav
              aria-label="Breadcrumb"
              className="flex shrink-0 items-center gap-1.5 text-xs text-white/95 sm:text-[13px]"
            >
              <Link
                href="/"
                className="transition-opacity hover:opacity-85 hover:underline underline-offset-2"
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
