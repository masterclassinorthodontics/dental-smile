"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import "swiper/css";

// 1. PASTE YOUR YOUTUBE LINKS AND THUMBNAILS HERE
const VIDEO_TESTIMONIALS = [
  {
    id: 1,
    title: "Mission Smile Testimonial 1",
    channel: "MISSION SMILE DENTAL CENTRE",
    url: "https://www.youtube.com/embed/4SsIH6PHXBk?autoplay=1", // Paste any YouTube / Shorts / youtu.be link
    thumbnail: "", // Optional: paste "/images/thumb1.jpg" or leave "" to auto-load from YouTube
  },
  {
    id: 2,
    title: "Mission Smile Testimonial 2",
    channel: "MISSION SMILE DENTAL CENTRE",
    url: "https://www.youtube.com/embed/eRh5FBPONgk?autoplay=1",
    thumbnail: "",
  },
  {
    id: 3,
    title: "Mission Smile Testimonial 3",
    channel: "MISSION SMILE DENTAL CENTRE",
    url: "https://www.youtube.com/embed/LSWrjrXArQs?autoplay=1",
    thumbnail: "",
  },
  {
    id: 4,
    title: "Mission Smile Testimonial 4",
    channel: "MISSION SMILE DENTAL CENTRE",
    url: "https://www.youtube.com/embed/04-wFwziZEA?autoplay=1",
    thumbnail: "",
  },
];

// Helper to extract video ID from any YouTube link format
function getYouTubeId(urlOrId) {
  if (!urlOrId) return "";
  if (/^[a-zA-Z0-9_-]{11}$/.test(urlOrId)) return urlOrId;

  try {
    const url = new URL(urlOrId);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace("/", "").split("/")[0];
    }
    if (url.searchParams.get("v")) {
      return url.searchParams.get("v");
    }
    const parts = url.pathname.split("/").filter(Boolean);
    const markerIndex = parts.findIndex((p) =>
      ["embed", "shorts", "live", "v"].includes(p)
    );
    if (markerIndex !== -1 && parts[markerIndex + 1]) {
      return parts[markerIndex + 1];
    }
  } catch {
    return urlOrId;
  }

  return urlOrId;
}

export default function VideoTestimonialsSection({
  videos = VIDEO_TESTIMONIALS,
}) {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null); // null = modal closed
  const [activeArrow, setActiveArrow] = useState(null); // "prev" | "next" | null

  // Prepare videos with parsed ID and fallback YouTube thumbnail
  const normalizedVideos = videos.map((video) => {
    const youtubeId = video.youtubeId || getYouTubeId(video.url);
    return {
      ...video,
      youtubeId,
      thumbnail:
        video.thumbnail && video.thumbnail.trim() !== ""
          ? video.thumbnail
          : youtubeId
          ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
          : "",
    };
  });

  const isModalOpen = activeIndex !== null;
  const currentVideo = isModalOpen ? normalizedVideos[activeIndex] : null;

  const openModal = (index) => {
    setActiveIndex(index);
  };

  const closeModal = () => {
    setActiveIndex(null);
  };

  const handleCarouselPrev = () => {
    setActiveArrow("prev");
    swiperRef.current?.slidePrev();
  };

  const handleCarouselNext = () => {
    setActiveArrow("next");
    swiperRef.current?.slideNext();
  };

  const goPrevVideo = (e) => {
    e?.stopPropagation();
    setActiveArrow("prev");
    if (activeIndex === null) return;
    setActiveIndex(
      (prev) => (prev - 1 + normalizedVideos.length) % normalizedVideos.length
    );
  };

  const goNextVideo = (e) => {
    e?.stopPropagation();
    setActiveArrow("next");
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev + 1) % normalizedVideos.length);
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") {
        setActiveArrow("prev");
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + normalizedVideos.length) % normalizedVideos.length
        );
      }
      if (e.key === "ArrowRight") {
        setActiveArrow("next");
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % normalizedVideos.length
        );
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen, normalizedVideos.length]);

  return (
    <section className="w-full bg-white py-12 md:py-16 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto relative">
        {/* Carousel Left Arrow */}
        <button
          type="button"
          onClick={handleCarouselPrev}
          aria-label="Previous video testimonials"
          className={`hidden sm:flex items-center justify-center w-10 h-10 rounded-full shadow-md transition-colors absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 cursor-pointer ${
            activeArrow === "prev"
              ? "bg-black text-white border border-black"
              : "bg-[#1DA1F2] hover:bg-[#0C85D0] text-white"
          }`}
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Carousel Right Arrow */}
        <button
          type="button"
          onClick={handleCarouselNext}
          aria-label="Next video testimonials"
          className={`hidden sm:flex items-center justify-center w-10 h-10 rounded-full shadow-md transition-colors absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 cursor-pointer ${
            activeArrow === "next"
              ? "bg-black text-white border border-black"
              : "bg-[#1DA1F2] hover:bg-[#0C85D0] text-white"
          }`}
        >
          <ChevronRight className="w-5 h-5 stroke-[2.5]" />
        </button>

        <Swiper
          modules={[Navigation]}
          loop={normalizedVideos.length > 1}
          spaceBetween={18}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 18 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="w-full"
        >
          {normalizedVideos.map((video, index) => (
            <SwiperSlide key={video.id}>
              <button
                type="button"
                onClick={() => openModal(index)}
                aria-label={`Play ${video.title}`}
                className="group relative w-full h-[300px] sm:h-[320px] bg-[#1F242B] overflow-hidden flex items-center justify-center cursor-pointer focus:outline-none"
              >
                {/* Blurred Side Backdrop */}
                <img
                  src={video.thumbnail}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-125 blur-md opacity-45"
                  loading="lazy"
                />

                {/* Portrait Video Poster */}
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="relative z-10 h-full w-auto max-w-[54%] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />

                {/* Centered Red Play Button */}
                <span className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-[#E11D48] group-hover:bg-[#BE123C] text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <svg
                      className="w-5 h-5 translate-x-[1px]"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M8 5.5v13l11-6.5-11-6.5z" />
                    </svg>
                  </span>
                </span>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Lightbox Video Modal */}
      {isModalOpen && currentVideo && (
        <div
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label={currentVideo.title}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-[2px] flex items-center justify-center px-4 sm:px-14 py-8"
        >
          {/* Outer Left Arrow */}
          <button
            type="button"
            onClick={goPrevVideo}
            aria-label="Previous video"
            className={`fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 rounded-full p-2 cursor-pointer transition-colors ${
              activeArrow === "prev"
                ? "bg-black text-white border border-white/40"
                : "text-white/85 hover:text-white"
            }`}
          >
            <ChevronLeft className="w-9 h-9 sm:w-11 sm:h-11 stroke-[1.75]" />
          </button>

          {/* Outer Right Arrow */}
          <button
            type="button"
            onClick={goNextVideo}
            aria-label="Next video"
            className={`fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 rounded-full p-2 cursor-pointer transition-colors ${
              activeArrow === "next"
                ? "bg-black text-white border border-white/40"
                : "text-white/85 hover:text-white"
            }`}
          >
            <ChevronRight className="w-9 h-9 sm:w-11 sm:h-11 stroke-[1.75]" />
          </button>

          {/* Modal Player Box */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-black shadow-2xl border border-white/10"
          >
            {/* Red Circular Close Button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close video modal"
              className="absolute -top-4 -right-4 z-50 w-9 h-9 rounded-full bg-[#EF4444] hover:bg-[#DC2626] text-white flex items-center justify-center shadow-lg cursor-pointer transition-colors"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>

            {/* Video Title Header Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-gradient-to-b from-black/90 to-black/60 text-white">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-semibold truncate">
                  {currentVideo.title}
                </p>
                <p className="text-[11px] tracking-wide text-white/75 uppercase truncate">
                  {currentVideo.channel}
                </p>
              </div>
              <span className="text-xs text-white/70 shrink-0 ml-3">
                {activeIndex + 1} / {normalizedVideos.length}
              </span>
            </div>

            {/* Responsive Video Frame */}
            <div className="w-full aspect-video bg-black">
              <iframe
                key={currentVideo.youtubeId + "-" + activeIndex}
                src={`https://www.youtube.com/embed/${currentVideo.youtubeId}?autoplay=1&rel=0`}
                title={currentVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
