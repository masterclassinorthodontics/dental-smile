"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const SLIDES = [
  {
    id: 1,
    image: "https://www.missionsmile.net/wp-content/uploads/2026/07/dental-clinic-kolkata.webp",
    title:
      "Mission Smile: Advanced Dental Clinic In Kolkata For Complete Oral Care",
    description:
      "Mission Smile Dental Clinic offers expert dental care in Kolkata with advanced treatments, painless procedures, and a patient-friendly approach.",
    ctaLabel: "Call Us",
    ctaHref: "tel:+918981222220",
    isExternal: true,
  },
  {
    id: 2,
    image: "https://www.missionsmile.net/wp-content/uploads/2026/07/best-dental-clinic-in-kolkata.webp",
    title: "Schedule An Appointment With Our Dental Specialists",
    description:
      "Experience world-class dentistry for a perfect smile with our skilled specialists. Book your appointment today!",
    ctaLabel: "Book an Appointment",
    ctaHref: "/book-an-appointment",
    isExternal: false,
  },
  {
    id: 3,
    image: "https://www.missionsmile.net/wp-content/uploads/2026/07/top-dental-clinic-in-kolkata.webp",
    title: "Family-friendly Dental Care At Mission Smile Clinic",
    description:
      "Trust your family's dental health to us. We offer a warm and friendly environment, ensuring everyone receives top-notch care.",
    ctaLabel: "View More",
    ctaHref: "/gallery",
    isExternal: false,
  },
];

export default function HomeBanner() {
  const [activeArrow, setActiveArrow] = useState(null);

  return (
    <section className="relative w-full overflow-hidden bg-gray-900">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        loop={true}
        speed={700}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation={{
          prevEl: ".hero-prev-btn",
          nextEl: ".hero-next-btn",
        }}
        pagination={{
          el: ".hero-pagination",
          clickable: true,
        }}
        className="h-[460px] w-full sm:h-[520px] lg:h-[560px]"
      >
        {SLIDES.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative flex h-full w-full items-center">
              {/* Background Image */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Dark Overlay for Text Readability */}
              <div className="absolute inset-0 bg-black/50" />

              {/* Content */}
              <div className="relative z-10 mx-auto w-full px-6 sm:px-20">
                <div className="w-full max-w-none text-white">
                  <h1 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl md:text-4xl lg:text-[40px] lg:leading-[1.25]">
                    {slide.title}
                  </h1>

                  <p className="mt-4 w-full max-w-none text-sm font-normal leading-relaxed text-gray-100 sm:text-base">
                    {slide.description}
                  </p>

                  <div className="mt-7">
                    {slide.isExternal ? (
                      <a
                        href={slide.ctaHref}
                        className="inline-block bg-[#29ABE2] px-8 py-3 text-sm font-semibold text-white transition-colors
                        duration-800 ease-out hover:bg-[#000]"
                      >
                        {slide.ctaLabel}
                      </a>
                    ) : (
                      <Link
                        href={slide.ctaHref}
                        className="inline-block bg-[#29ABE2] px-8 py-3 text-sm font-semibold text-white transition-colors
                        duration-800 ease-out hover:bg-[#000]"
                      >
                        {slide.ctaLabel}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Mobile Pagination Dots (hidden on tablet/desktop) */}
      <div className="hero-pagination absolute bottom-5 left-0 right-0 z-20 flex items-center justify-center gap-2 sm:hidden" />

      {/* Left Circular Arrow (hidden on mobile) */}
      <button
        type="button"
        onClick={() => setActiveArrow("prev")}
        aria-label="Previous slide"
        className={`hero-prev-btn absolute left-5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-md transition-colors hover:bg-black sm:flex ${
          activeArrow === "prev" ? "bg-black" : "bg-[#29ABE2]"
        }`}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Right Circular Arrow (hidden on mobile) */}
      <button
        type="button"
        onClick={() => setActiveArrow("next")}
        aria-label="Next slide"
        className={`hero-next-btn absolute right-5 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-md transition-colors hover:bg-black sm:flex ${
          activeArrow === "next" ? "bg-black" : "bg-[#29ABE2]"
        }`}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </section>
  );
}
