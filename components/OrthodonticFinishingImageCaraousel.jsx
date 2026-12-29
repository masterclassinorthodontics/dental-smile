"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  LayoutGrid,
  X,
} from "lucide-react";

const GALLERY_PHOTOS = [
  {
    id: "photo-1",
    src: "/images/ortho-gallery-1.jpg",
    alt: "3D mandible model micro-implant placement demonstration",
  },
  {
    id: "photo-2",
    src: "/images/ortho-gallery-2.jpg",
    alt: "Orthodontic mentor reviewing clinical case with trainee",
  },
  {
    id: "photo-3",
    src: "https://www.missionsmile.net/wp-content/uploads/2026/03/IMG_3231.jpeg",
    alt: "Archwire bending and appliance adjustment close-up",
  },
  {
    id: "photo-4",
    src: "/images/ortho-gallery-4.jpg",
    alt: "TAD spring assembly practice on typodont model",
  },
  {
    id: "photo-5",
    src: "/images/ortho-gallery-5.jpg",
    alt: "Live clinical session at Mission Smile Dental Centre",
  },
  {
    id: "photo-6",
    src: "/images/ortho-gallery-6.jpg",
    alt: "Bracket positioning and lab workflow training",
  },
  {
    id: "photo-7",
    src: "https://www.missionsmile.net/wp-content/uploads/2025/12/Img-7.jpg",
    alt: "",
  },
];

const TRANSITION_MS = 500;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function OrthodonticFinishingImageCaraouselSection({
  photos = GALLERY_PHOTOS,
  totalCountLabel,
  cardClassName = "h-[310px] w-full object-cover sm:h-[340px]",
}) {
  const carouselRef = useRef(null);
  const trackRef = useRef(null);
  const cardRef = useRef(null);
  const thumbTrackRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const pendingResetRef = useRef(null);
  const stepRef = useRef(0);
  const timerRef = useRef(null);

  const [items, setItems] = useState(photos);
  const [activeArrow, setActiveArrow] = useState(null); // "left" | "right" | null

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFilmstrip, setShowFilmstrip] = useState(true);

  useEffect(() => {
    setItems(photos);
  }, [photos]);

  // Reset active arrow background when clicking outside the carousel
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (carouselRef.current && !carouselRef.current.contains(event.target)) {
        setActiveArrow(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Synchronously align transform before paint on queue rotation
  useLayoutEffect(() => {
    const track = trackRef.current;
    const mode = pendingResetRef.current;
    if (!track || !mode) return;
    pendingResetRef.current = null;

    const step = stepRef.current;
    track.style.transition = "none";

    if (mode === "next") {
      track.style.transform = "translate3d(0px, 0, 0)";
      isAnimatingRef.current = false;
    } else if (mode === "prev") {
      track.style.transform = `translate3d(-${step}px, 0, 0)`;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          track.style.transition = `transform ${TRANSITION_MS}ms ${EASING}`;
          track.style.transform = "translate3d(0px, 0, 0)";
        });
      });
    }
  }, [items]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        setIsPlaying(false);
        setZoomed(false);
      } else if (e.key === "ArrowRight") {
        setZoomed(false);
        setLightboxIndex((prev) => (prev + 1) % photos.length);
      } else if (e.key === "ArrowLeft") {
        setZoomed(false);
        setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, photos.length]);

  // Slideshow autoplay inside lightbox
  useEffect(() => {
    if (!lightboxOpen || !isPlaying || photos.length <= 1) return;

    const interval = setInterval(() => {
      setZoomed(false);
      setLightboxIndex((prev) => (prev + 1) % photos.length);
    }, 2600);

    return () => clearInterval(interval);
  }, [lightboxOpen, isPlaying, photos.length]);

  // Keep active thumbnail visible in filmstrip
  useEffect(() => {
    if (!lightboxOpen || !thumbTrackRef.current) return;
    const activeThumb = thumbTrackRef.current.children[lightboxIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [lightboxIndex, lightboxOpen]);

  const getStepSize = () => {
    const cardWidth = cardRef.current
      ? cardRef.current.getBoundingClientRect().width
      : 360;
    return cardWidth + 20;
  };

  const slideNext = () => {
    setActiveArrow("right");
    if (items.length <= 1 || isAnimatingRef.current) return;

    const track = trackRef.current;
    if (!track) return;

    isAnimatingRef.current = true;
    const step = getStepSize();
    stepRef.current = step;

    track.style.transition = `transform ${TRANSITION_MS}ms ${EASING}`;
    track.style.transform = `translate3d(-${step}px, 0, 0)`;

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      track.removeEventListener("transitionend", onEnd);
      pendingResetRef.current = "next";
      setItems((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
    };

    const onEnd = (e) => {
      if (e.target === track && e.propertyName === "transform") finish();
    };

    track.addEventListener("transitionend", onEnd);
    timerRef.current = setTimeout(finish, TRANSITION_MS + 90);
  };

  const slidePrev = () => {
    setActiveArrow("left");
    if (items.length <= 1 || isAnimatingRef.current) return;

    const track = trackRef.current;
    if (!track) return;

    isAnimatingRef.current = true;
    const step = getStepSize();
    stepRef.current = step;

    pendingResetRef.current = "prev";
    setItems((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      track.removeEventListener("transitionend", onEnd);
      track.style.transition = "none";
      isAnimatingRef.current = false;
    };

    const onEnd = (e) => {
      if (e.target === track && e.propertyName === "transform") finish();
    };

    track.addEventListener("transitionend", onEnd);
    timerRef.current = setTimeout(finish, TRANSITION_MS + 90);
  };

  const openLightbox = (photoId) => {
    const foundIndex = photos.findIndex((p) => p.id === photoId);
    setLightboxIndex(foundIndex >= 0 ? foundIndex : 0);
    setZoomed(false);
    setIsPlaying(false);
    setLightboxOpen(true);
  };

  const currentPhoto = photos[lightboxIndex] || photos[0];

  return (
    <>
      <section
        id="orthodontic-photo-gallery"
        className="w-full bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div ref={carouselRef} className="relative">
            {/* Left Arrow */}
            <button
              type="button"
              onClick={slidePrev}
              aria-label="Previous gallery photos"
              aria-pressed={activeArrow === "left"}
              className={`absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-md transition cursor-pointer ${
                activeArrow === "left"
                  ? "bg-black"
                  : "bg-[#0095da] hover:bg-[#007bb5]"
              }`}
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
            </button>

            {/* Viewport */}
            <div className="overflow-hidden pb-1">
              <div
                ref={trackRef}
                className="flex gap-5 [transform:translate3d(0px,0,0)] [backface-visibility:hidden] will-change-transform"
              >
                {items.map((photo, idx) => (
                  <button
                    key={photo.id}
                    ref={idx === 0 ? cardRef : null}
                    type="button"
                    onClick={() => openLightbox(photo.id)}
                    className="group w-full shrink-0 overflow-hidden rounded-md border-2 border-[#38bdf8] bg-gray-100 text-left shadow-sm transition hover:border-[#1d2d5c] cursor-pointer sm:w-[calc((100%-2.5rem)/3)]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className={cardClassName}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={slideNext}
              aria-label="Next gallery photos"
              aria-pressed={activeArrow === "right"}
              className={`absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-md transition cursor-pointer ${
                activeArrow === "right"
                  ? "bg-black"
                  : "bg-[#0095da] hover:bg-[#007bb5]"
              }`}
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox Modal */}
      {lightboxOpen && currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 text-white"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <div className="text-sm font-medium tracking-wide text-gray-200">
              {lightboxIndex + 1} / {totalCountLabel || photos.length}
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="rounded p-1.5 text-gray-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                {zoomed ? (
                  <ZoomOut className="h-5 w-5" />
                ) : (
                  <ZoomIn className="h-5 w-5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                className="rounded p-1.5 text-gray-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowFilmstrip((s) => !s)}
                aria-label="Toggle thumbnails"
                className={`rounded p-1.5 transition hover:bg-white/10 cursor-pointer ${
                  showFilmstrip ? "text-[#38bdf8]" : "text-gray-200"
                }`}
              >
                <LayoutGrid className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  setIsPlaying(false);
                  setZoomed(false);
                }}
                aria-label="Close lightbox"
                className="rounded p-1.5 text-gray-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-12 py-4">
            <button
              type="button"
              onClick={() => {
                setZoomed(false);
                setLightboxIndex(
                  (prev) => (prev - 1 + photos.length) % photos.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white cursor-pointer sm:left-6"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              onClick={() => setZoomed((z) => !z)}
              className={`max-h-[72vh] w-auto max-w-full rounded-sm object-contain transition-transform duration-300 cursor-zoom-in ${
                zoomed ? "scale-150 cursor-zoom-out" : "scale-100"
              }`}
            />

            <button
              type="button"
              onClick={() => {
                setZoomed(false);
                setLightboxIndex((prev) => (prev + 1) % photos.length);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white cursor-pointer sm:right-6"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>

          {/* Bottom Thumbnail Filmstrip */}
          {showFilmstrip && (
            <div className="border-t border-white/10 bg-black/80 px-4 py-2.5">
              <div
                ref={thumbTrackRef}
                className="mx-auto flex max-w-6xl gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {photos.map((photo, idx) => {
                  const isCurrent = idx === lightboxIndex;
                  return (
                    <button
                      key={`thumb-${photo.id}`}
                      type="button"
                      onClick={() => {
                        setZoomed(false);
                        setLightboxIndex(idx);
                      }}
                      className={`h-14 w-20 shrink-0 overflow-hidden border-2 transition cursor-pointer ${
                        isCurrent
                          ? "border-[#0095da] opacity-100"
                          : "border-transparent opacity-55 hover:opacity-90"
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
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
    </>
  );
}
