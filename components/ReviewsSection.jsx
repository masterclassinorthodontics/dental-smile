"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight, Star, BadgeCheck } from "lucide-react";
import "swiper/css";

const REVIEWS = [
  {
    id: 1,
    name: "Kankana Roy",
    time: "4 months ago",
    avatarType: "letter",
    avatarLetter: "K",
    avatarBg: "bg-[#6B9B37]",
    rating: 5,
    shortText:
      "I had wonderful experience at the clinic .the staff was very kind and the office was super clean . The dentist explained every step and...",
    fullText:
      "I had wonderful experience at the clinic. The staff was very kind and the office was super clean. The dentist explained every step and made me feel safe. My treatment was fast and comfortable.",
  },
  {
    id: 2,
    name: "Sahil",
    time: "4 months ago",
    avatarType: "image",
    avatarSrc: "/images/reviews/sahil.jpg",
    rating: 5,
    shortText:
      "I would like to express my sincere appreciation for the excellent care I received throughout my orthodontic treatment....",
    fullText:
      "I would like to express my sincere appreciation for the excellent care I received throughout my orthodontic treatment. Every visit was well-planned and the team was always attentive.",
  },
  {
    id: 3,
    name: "Disha Kedia",
    time: "4 months ago",
    avatarType: "image",
    avatarSrc: "/images/reviews/disha.jpg",
    rating: 5,
    shortText:
      "Amazing experience.. with awesome results.. recommend for everyone to visit Mission Smile 😀 ...",
    fullText:
      "Amazing experience with awesome results. Recommend for everyone to visit Mission Smile. Dr. Angshuman and the entire clinic team are thorough and welcoming.",
  },
  {
    id: 4,
    name: "Anirban Sen",
    time: "3 months ago",
    avatarType: "letter",
    avatarLetter: "A",
    avatarBg: "bg-[#1A95CB]",
    rating: 5,
    shortText:
      "Clear aligner consultation was very detailed. Digital scan was quick and all queries were answered patiently...",
    fullText:
      "Clear aligner consultation was very detailed. Digital scan was quick and all queries were answered patiently without any rush.",
  },
  {
    id: 5,
    name: "Priyanka Chatterjee",
    time: "3 months ago",
    avatarType: "letter",
    avatarLetter: "P",
    avatarBg: "bg-[#D97706]",
    rating: 5,
    shortText:
      "Very hygienic setup in Kolkata. Appointments run on time and the doctors genuinely care about long-term results...",
    fullText:
      "Very hygienic setup in Kolkata. Appointments run on time and the doctors genuinely care about long-term results rather than quick fixes.",
  },
  {
    id: 6,
    name: "Rohan Mukherjee",
    time: "2 months ago",
    avatarType: "letter",
    avatarLetter: "R",
    avatarBg: "bg-[#4F46E5]",
    rating: 5,
    shortText:
      "Came for braces follow-up and ended up feeling completely at ease. Transparent pricing and polite reception...",
    fullText:
      "Came for braces follow-up and ended up feeling completely at ease. Transparent pricing and polite reception made every appointment stress-free.",
  },
  {
    id: 7,
    name: "Meghna Das",
    time: "2 months ago",
    avatarType: "letter",
    avatarLetter: "M",
    avatarBg: "bg-[#0D9488]",
    rating: 5,
    shortText:
      "Top-notch orthodontic clinic. Everything from sterilization to progress tracking is handled professionally...",
    fullText:
      "Top-notch orthodontic clinic. Everything from sterilization to progress tracking is handled professionally. Couldn't ask for a better experience.",
  },
  {
    id: 8,
    name: "Saurabh Ghosh",
    time: "1 month ago",
    avatarType: "letter",
    avatarLetter: "S",
    avatarBg: "bg-[#DC2626]",
    rating: 5,
    shortText:
      "Great guidance for Invisalign treatment. Clear timelines, friendly assistants, and noticeable improvement...",
    fullText:
      "Great guidance for Invisalign treatment. Clear timelines, friendly assistants, and noticeable improvement within a few months.",
  },
];

function StarRow({ count = 5 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, idx) => (
        <Star
          key={idx}
          className="w-4 h-4 fill-[#F4B400] text-[#F4B400]"
        />
      ))}
    </div>
  );
}

export default function ReviewsSection({
  writeReviewHref = "/book-an-appointment",
}) {
  const swiperRef = useRef(null);
  const [expandedIds, setExpandedIds] = useState({});
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [activeArrow, setActiveArrow] = useState(null); // "prev" | "next" | null
  const [progress, setProgress] = useState(1 / REVIEWS.length);

  const toggleReadMore = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const syncSwiperState = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);

    const totalSlides = REVIEWS.length;
    const perView =
      typeof swiper.params.slidesPerView === "number"
        ? swiper.params.slidesPerView
        : 1;
    const maxIndex = Math.max(totalSlides - perView, 1);
    const ratio = Math.min(1, (swiper.activeIndex + 1) / totalSlides);
    const clamped =
      swiper.activeIndex === 0
        ? 1 / totalSlides
        : Math.max(ratio, swiper.activeIndex / maxIndex);

    setProgress(swiper.isEnd ? 1 : clamped);
  };

  const handlePrev = () => {
    setActiveArrow("prev");
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    setActiveArrow("next");
    swiperRef.current?.slideNext();
  };

  return (
    <section className="w-full bg-white py-14 md:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-[38px] font-normal text-[#1F2937] leading-tight">
            Dive into our reviews,
          </h2>
          <p className="text-2xl sm:text-3xl md:text-[38px] font-normal text-[#1F2937] leading-tight mt-1">
            where satisfaction speaks louder than words.
          </p>
        </div>

        {/* Main Layout: Left Summary + Right Swiper */}
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-8 lg:gap-10">
          {/* Clinic Summary */}
          <div className="w-full lg:w-[250px] shrink-0 flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:gap-3">
            <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-md bg-[#E5E7EB] flex items-center justify-center shrink-0 overflow-hidden">
              {/* Replace with clinic badge image if needed */}
              <svg
                className="w-8 h-8 text-[#9CA3AF]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H4zm2 10 3.5-4.5 2.5 3 3.5-4.5L20 15H6z" />
              </svg>
            </div>

            <div className="flex flex-col items-start">
              <h3 className="text-base sm:text-[17px] font-semibold text-[#111827] leading-snug">
                Mission Smile Invisalign
                <br className="hidden lg:inline" /> Orthodontic Dental Clinic
              </h3>

              <div className="mt-1.5">
                <StarRow count={5} />
              </div>

              <p className="text-sm text-[#374151] mt-1">
                469 Google reviews
              </p>

              <a
                href={writeReviewHref}
                className="mt-3 inline-flex items-center justify-center rounded-md border border-[#D1D5DB] bg-white px-4 py-2 text-sm font-medium text-[#111827] hover:bg-[#F9FAFB] transition-colors"
              >
                Write a review
              </a>
            </div>
          </div>

          {/* Swiper Container */}
          <div className="relative w-full flex-1 min-w-0">
            {/* Left Arrow (only visible after sliding away from index 0) */}
            {!isBeginning && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous reviews"
                className={`hidden sm:flex items-center justify-center w-9 h-9 rounded-full border shadow-sm transition-colors absolute -left-3 lg:-left-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer ${
                  activeArrow === "prev"
                    ? "bg-black text-white border-black"
                    : "bg-white text-[#374151] border-[#E5E7EB] hover:bg-[#4D4D4D] hover:text-white hover:border-[#1A95CB]"
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* Right Arrow (visible until the last review) */}
            {!isEnd && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next reviews"
                className={`hidden sm:flex items-center justify-center w-9 h-9 rounded-full border shadow-sm transition-colors absolute -right-3 lg:-right-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer ${
                  activeArrow === "next"
                    ? "bg-black text-white border-black"
                    : "bg-white text-[#374151] border-[#E5E7EB] hover:bg-[#4D4D4D] hover:text-white hover:border-[#1A95CB]"
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}

            <Swiper
              modules={[Navigation]}
              spaceBetween={18}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 18 },
                1024: { slidesPerView: 3, spaceBetween: 20 },
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                syncSwiperState(swiper);
              }}
              onSlideChange={(swiper) => syncSwiperState(swiper)}
              onResize={(swiper) => syncSwiperState(swiper)}
              className="w-full"
            >
              {REVIEWS.map((review) => {
                const isExpanded = !!expandedIds[review.id];

                return (
                  <SwiperSlide key={review.id} className="h-auto">
                    <article className="h-full min-h-[270px] rounded-xl bg-[#F3F4F6] p-6 flex flex-col justify-between">
                      <div>
                        {/* Header */}
                        <div className="flex items-center gap-3">
                          {review.avatarType === "image" ? (
                            <img
                              src={review.avatarSrc}
                              alt={review.name}
                              className="w-10 h-10 rounded-full object-cover shrink-0"
                              loading="lazy"
                            />
                          ) : (
                            <div
                              className={`w-10 h-10 rounded-full ${review.avatarBg} text-white font-semibold flex items-center justify-center shrink-0`}
                            >
                              {review.avatarLetter}
                            </div>
                          )}

                          <div className="min-w-0">
                            <h4 className="text-[15px] font-semibold text-[#111827] truncate">
                              {review.name}
                            </h4>
                            <p className="text-xs text-[#6B7280]">
                              {review.time}
                            </p>
                          </div>
                        </div>

                        {/* Stars + Verified Badge */}
                        <div className="flex items-center gap-1.5 mt-4">
                          <StarRow count={review.rating} />
                          <BadgeCheck
                            className="w-4 h-4 fill-[#4285F4] text-white shrink-0"
                            aria-label="Verified review"
                          />
                        </div>

                        {/* Review Text */}
                        <p className="mt-3.5 text-[15px] leading-relaxed text-[#1F2937]">
                          {isExpanded ? review.fullText : review.shortText}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleReadMore(review.id)}
                        className="mt-5 text-left text-xs text-[#6B7280] hover:text-[#111827] transition-colors w-fit cursor-pointer"
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                    </article>
                  </SwiperSlide>
                );
              })}
            </Swiper>

            {/* Mobile Progress Bar (matches mobile screenshot) */}
            <div className="mt-6 sm:hidden flex justify-center">
              <div className="w-48 h-1.5 rounded-full bg-[#D1D5DB] overflow-hidden">
                <div
                  className="h-full bg-[#4B5563] rounded-full transition-all duration-300"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
