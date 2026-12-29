"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Grid,
  Pause,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const DEFAULT_GALLERY_PHOTOS = Array.from({ length: 68 }, (_, idx) => {
  const num = idx + 1;
  const presets = [
    {
      src: "https://www.missionsmile.net/wp-content/uploads/2025/12/IMG_1915-scaled.jpg",
      alt: "Dental implant model examination in surgical gown",
    },
    {
      src: "https://www.missionsmile.net/wp-content/uploads/2025/12/IMG_1964-scaled.jpg",
      alt: "Hands-on oral implantology procedure with patient",
    },
    {
      src: "/images/implantology-gallery-3.jpg",
      alt: "Doctor consultation and sterilization lab discussion",
    },
    {
        src: "https://www.missionsmile.net/wp-content/uploads/2025/10/1481969573DSC_0023-min.webp",
        alt: "Implantology"
    },
    {
        src: "",
        alt: "",
    },
    {
        src: "",
        alt: "",
    },
  ];
  const base = presets[idx % presets.length];
  return {
    id: `implant-photo-${num}`,
    src: base.src,
    alt: `${base.alt} (${num})`,
  };
});

export default function ImplantologyPhotoCarouselSection({
  photos = DEFAULT_GALLERY_PHOTOS,
}) {
  const total = photos.length;
  const [startIndex, setStartIndex] = useState(0);

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(true);

  const modalRef = useRef(null);
  const thumbRefs = useRef([]);

  const visibleCount = Math.min(3, total);
  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    const index = (startIndex + offset) % total;
    return { index, photo: photos[index] };
  });

  const prevRow = useCallback(() => {
    if (!total) return;
    setStartIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const nextRow = useCallback(() => {
    if (!total) return;
    setStartIndex((prev) => (prev + 1) % total);
  }, [total]);

  const openLightbox = (index) => {
    setActiveIndex(index);
    setIsZoomed(false);
    setIsPlaying(false);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    setIsZoomed(false);
    setIsPlaying(false);
  }, []);

  const prevLightbox = useCallback(() => {
    if (!total) return;
    setIsZoomed(false);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const nextLightbox = useCallback(() => {
    if (!total) return;
    setIsZoomed(false);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && modalRef.current?.requestFullscreen) {
        await modalRef.current.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen errors in restricted browsers
    }
  };

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevLightbox();
      if (e.key === "ArrowRight") nextLightbox();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, closeLightbox, prevLightbox, nextLightbox]);

  // Slideshow autoplay
  useEffect(() => {
    if (!lightboxOpen || !isPlaying || !total) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
      setIsZoomed(false);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [lightboxOpen, isPlaying, total]);

  // Keep active thumbnail centered in filmstrip
  useEffect(() => {
    if (!lightboxOpen || !showThumbnails) return;
    const el = thumbRefs.current[activeIndex];
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeIndex, lightboxOpen, showThumbnails]);

  if (!total) return null;

  const activePhoto = photos[activeIndex];
  const prevPhoto = photos[(activeIndex - 1 + total) % total];
  const nextPhoto = photos[(activeIndex + 1) % total];

  return (
    <section className="w-full bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="relative flex items-center">
          {/* Left Circular Carousel Arrow */}
          <button
            type="button"
            onClick={prevRow}
            aria-label="Previous training photos"
            className="absolute left-3 z-20 flex h-10 w-10 -translate-y-1/2 top-1/2 items-center justify-center rounded-full bg-[#0095da] text-white shadow-md transition hover:bg-[#007bb5] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
          </button>

          {/* Single Row of 3 Cards */}
          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3">
            {visibleItems.map(({ index, photo }) => (
              <button
                key={`${photo.id}-${index}`}
                type="button"
                onClick={() => openLightbox(index)}
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border-2 border-[#0095da] bg-gray-100 text-left focus:outline-none focus:ring-2 focus:ring-[#0095da] cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>

          {/* Right Circular Carousel Arrow */}
          <button
            type="button"
            onClick={nextRow}
            aria-label="Next training photos"
            className="absolute right-3 z-20 flex h-10 w-10 -translate-y-1/2 top-1/2 items-center justify-center rounded-full bg-[#0095da] text-white shadow-md transition hover:bg-[#007bb5] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label="Training photo lightbox"
          className="fixed inset-0 z-50 flex flex-col bg-[#1f2124]/95 text-white select-none"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-5 py-3.5 text-sm">
            <div className="font-medium tracking-wide text-white/90">
              {activeIndex + 1} / {total}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                className="text-white/85 transition hover:text-white cursor-pointer"
              >
                {isZoomed ? (
                  <ZoomOut className="h-5 w-5" />
                ) : (
                  <ZoomIn className="h-5 w-5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                className="text-white/85 transition hover:text-white cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen"
                className="text-white/85 transition hover:text-white cursor-pointer"
              >
                <Expand className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setShowThumbnails((t) => !t)}
                aria-label="Toggle thumbnail strip"
                className={`transition cursor-pointer ${
                  showThumbnails
                    ? "text-white"
                    : "text-white/50 hover:text-white"
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="text-white/85 transition hover:text-white cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Main Stage with Side Previews */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-10">
            {/* Left Dimmed Preview */}
            <div className="hidden lg:flex w-64 shrink-0 items-center justify-end pr-6 opacity-30">
              <img
                src={prevPhoto.src}
                alt=""
                aria-hidden="true"
                className="max-h-[58vh] w-full rounded object-cover"
              />
            </div>

            {/* Prev Button */}
            <button
              type="button"
              onClick={prevLightbox}
              aria-label="Previous image"
              className="absolute left-4 sm:left-8 z-20 flex h-11 w-11 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-8 w-8" strokeWidth={1.75} />
            </button>

            {/* Active Image */}
            <div
              onClick={() => setIsZoomed((z) => !z)}
              className="flex max-h-full max-w-full items-center justify-center overflow-hidden cursor-zoom-in"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className={`max-h-[70vh] w-auto max-w-full rounded object-contain shadow-2xl transition-transform duration-300 ${
                  isZoomed ? "scale-150 cursor-zoom-out" : "scale-100"
                }`}
              />
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={nextLightbox}
              aria-label="Next image"
              className="absolute right-4 sm:right-8 z-20 flex h-11 w-11 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-8 w-8" strokeWidth={1.75} />
            </button>

            {/* Right Dimmed Preview */}
            <div className="hidden lg:flex w-64 shrink-0 items-center justify-start pl-6 opacity-30">
              <img
                src={nextPhoto.src}
                alt=""
                aria-hidden="true"
                className="max-h-[58vh] w-full rounded object-cover"
              />
            </div>
          </div>

          {/* Bottom Thumbnail Filmstrip */}
          {showThumbnails && (
            <div className="border-t border-white/10 bg-[#141618] px-4 py-2.5">
              <div className="mx-auto flex max-w-full gap-1.5 overflow-x-auto pb-1">
                {photos.map((photo, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={photo.id}
                      ref={(el) => {
                        thumbRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setIsZoomed(false);
                      }}
                      aria-label={`View photo ${idx + 1}`}
                      className={`relative h-12 w-20 shrink-0 overflow-hidden border-2 transition cursor-pointer ${
                        isActive
                          ? "border-[#0095da] opacity-100"
                          : "border-transparent opacity-50 hover:opacity-85"
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
