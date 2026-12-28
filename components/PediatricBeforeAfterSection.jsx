"use client";

import React, { useState } from "react";

const DEFAULT_CASES = [
  {
    src: "https://www.missionsmile.net/wp-content/uploads/2025/10/detertraj.webp",
    alt: "Before and after dental scaling and plaque removal",
  },
  {
    src: "https://www.missionsmile.net/wp-content/uploads/2025/10/Gum-grafting2.webp",
    alt: "Before and after gum recession treatment",
  },
  {
    src: "https://www.missionsmile.net/wp-content/uploads/2025/10/root-coverage-before-after.webp",
    alt: "Before and after teeth cleaning and whitening",
  },
  {
    src: "https://www.missionsmile.net/wp-content/uploads/2025/10/Ahles.webp",
    alt: "Before and after lower teeth alignment and gum care",
  },
];

export default function PediatricBeforeAfterSection({
  cases = DEFAULT_CASES,
  enableLightbox = true,
}) {
  const [activeIndex, setActiveIndex] = useState(null);

  const openModal = (idx) => {
    if (!enableLightbox) return;
    setActiveIndex(idx);
  };

  const closeModal = () => setActiveIndex(null);

  const showPrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? cases.length - 1 : prev - 1));
  };

  const showNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === cases.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        {/* 3-Column Grid (4th item wraps to second row, left-aligned) */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => openModal(idx)}
              className={`group block w-full overflow-hidden bg-white text-left focus:outline-none ${
                enableLightbox ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="block aspect-[4/3] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Optional Lightbox Modal */}
      {enableLightbox && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close gallery"
            className="absolute top-4 right-5 cursor-pointer text-3xl leading-none text-white/90 hover:text-white"
          >
            &times;
          </button>

          {cases.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-3 cursor-pointer rounded-full bg-black/40 px-3 py-2 text-2xl text-white hover:bg-black/70 sm:left-6"
              >
                &#8249;
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-3 cursor-pointer rounded-full bg-black/40 px-3 py-2 text-2xl text-white hover:bg-black/70 sm:right-6"
              >
                &#8250;
              </button>
            </>
          )}

          <img
            src={cases[activeIndex].src}
            alt={cases[activeIndex].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded-sm bg-white object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
