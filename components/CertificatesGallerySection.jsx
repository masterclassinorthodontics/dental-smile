"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Grid,
  Grip,
  Maximize2,
  Minimize2,
  Maximize,
  Minimize,
  Pause,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const CERTIFICATES = [
  {
    id: 1,
    title: "AIIMS New Delhi Orthodontics Certificate",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/09/Certificate19.webp",
  },
  {
    id: 2,
    title: "National Board of Examinations Diplomate",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/09/Certificate15.webp",
  },
  {
    id: 3,
    title: "Invisalign Platinum Provider 2022",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-23-at-6.35.34-PM.jpeg",
  },
  {
    id: 4,
    title: "Invisalign Platinum Provider 2023",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-23-at-3.37.14-PM.jpeg",
  },
  {
    id: 5,
    title: "Invisalign Platinum Provider 2024",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-23-at-6.35.33-PM.jpeg",
  },
  {
    id: 6,
    title: "World Federation of Orthodontists Fellow",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/WFO-Certificate_page-0001.jpg",
  },
  {
    id: 7,
    title: "American Association of Orthodontists International Member",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/AAO-CERTIFICATE_page-0001.jpg",
  },
  {
    id: 8,
    title: "World Federation of Orthodontists Presentation Certificate",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/WFO-Rio-Topic-certificate_page-0001-1.jpg",
  },
  {
    id: 9,
    title: "Indian Orthodontic Society Plaque",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/54th-ioc.jpeg",
  },
  {
    id: 10,
    title: "54th Indian Orthodontic Conference Speaker",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/54th-IOC-Certificate-Guest-speaker.jpeg",
  },
  {
    id: 11,
    title: "Ortho Bytes Certificate of Merit",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/Sir-Dr-Angshuman-Bhattacharya_page-0001-1.jpg",
  },
  {
    id: 12,
    title: "55th Indian Orthodontic Conference Appreciation",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/Certificate-of-Appreciation-for-Chairpersons_page-0001.jpg",
  },
  {
    id: 13,
    title: "College of Dental Surgery Manipal",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/09/Certificate31.webp",
  },
  {
    id: 14,
    title: "Gitam Dental COllege Orthodontics Symposium",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-23-at-3.37.14-PM-1.jpeg",
  },
  {
    id: 15,
    title: "58th Indian Orthodontic Conference",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/58th-IOC-certificate.jpeg",
  },
  {
    id: 16,
    title: "Indian Orthodontic Society 2024",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/IOS-Aligner-masterclass-.jpeg",
  },
  {
    id: 17,
    title: "Shape memory Aligners Biomechanics",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/AIIMS-Certificate_page-0001.jpg",
  },
  {
    id: 18,
    title: "Indian Dental Association 2017",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/09/Certificate6.webp",
  },
  {
    id: 19,
    title: "100 Years of Dental Education",
    image: 'https://www.missionsmile.net/wp-content/uploads/2025/12/WhatsApp-Image-2025-12-23-at-3.50.33-PM.jpeg'
  },
  {
    id: 20,
    title: "Teerthanker Mahaveer University",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/PDF1-Certificate-Speaker-Dental-IIC-dr.angshuman_page-0001.jpg",
  }
];

export default function CertificatesGallerySection({
  certificates = CERTIFICATES,
  slideshowIntervalMs = 2500,
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(true);

  const lightboxRef = useRef(null);
  const thumbRefs = useRef([]);

  const total = certificates.length;
  const isOpen = activeIndex !== null && total > 0;
  const activeCert = isOpen ? certificates[activeIndex] ?? null : null;

  const exitBrowserFullscreenIfActive = useCallback(async () => {
    if (typeof document !== "undefined" && document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // Ignore if browser denies exit
      }
    }
  }, []);

  const openLightbox = (index) => {
    setIsZoomed(false);
    setIsPlaying(false);
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setIsPlaying(false);
    setIsZoomed(false);
    setIsFullscreen(false);
    setActiveIndex(null);
    exitBrowserFullscreenIfActive();
  }, [exitBrowserFullscreenIfActive]);

  const goPrev = useCallback(() => {
    if (!total) return;
    setIsZoomed(false);
    setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + total) % total));
  }, [total]);

  const goNext = useCallback(() => {
    if (!total) return;
    setIsZoomed(false);
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % total));
  }, [total]);

  const toggleZoom = () => {
    setIsPlaying(false);
    setIsZoomed((prev) => !prev);
  };

  const toggleSlideshow = () => {
    setIsZoomed(false);
    setIsPlaying((prev) => !prev);
  };

  const toggleFullscreen = async () => {
    const el = lightboxRef.current;
    if (!el) return;

    if (!document.fullscreenElement && el.requestFullscreen) {
      try {
        await el.requestFullscreen();
        setIsFullscreen(true);
        return;
      } catch {
        // Fall back to CSS fullscreen mode
      }
    } else if (document.fullscreenElement && document.exitFullscreen) {
      try {
        await document.exitFullscreen();
        setIsFullscreen(false);
        return;
      } catch {
        // Fall back to CSS fullscreen mode
      }
    }

    setIsFullscreen((prev) => !prev);
  };

  // Sync fullscreen state with browser ESC / F11 exits
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Auto-advance slideshow
  useEffect(() => {
    if (!isOpen || !isPlaying || total <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % total));
    }, slideshowIntervalMs);

    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying, total, slideshowIntervalMs]);

  // Keep active thumbnail centered in the bottom strip
  useEffect(() => {
    if (!isOpen || !showThumbnails || activeIndex === null) return;
    thumbRefs.current[activeIndex]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeIndex, isOpen, showThumbnails]);

  // Lock page scroll + keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === " ") {
        e.preventDefault();
        toggleSlideshow();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeLightbox, goPrev, goNext]);

  return (
    <section className="w-full bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        {/* 4-Column Auto-Wrapping Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, index) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => openLightbox(index)}
              className="group relative aspect-[3/3] w-full overflow-hidden rounded-[8px] border border-[#E6EAF0] bg-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0BA6DB] hover:shadow-[0_12px_24px_rgba(11,166,219,0.16)] focus:outline-none focus:ring-2 focus:ring-[#0BA6DB] cursor-pointer"
            >
              <img
                src={cert.image}
                alt={cert.title}
                loading="lazy"
                className="h-full w-full rounded-[4px] object-cover bg-white transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox / Swiper Modal */}
      {isOpen && activeCert && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/90 text-white select-none"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative z-20 flex items-center justify-between px-4 sm:px-6 py-3 bg-gradient-to-b from-black/75 to-transparent"
          >
            <div className="text-xs sm:text-sm font-medium tracking-wide text-white/90 tabular-nums">
              {activeIndex + 1} / {total}
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={toggleZoom}
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                title={isZoomed ? "Zoom out" : "Zoom in"}
                className={`rounded p-2 transition-colors cursor-pointer ${
                  isZoomed
                    ? "bg-white/20 text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {isZoomed ? (
                  <ZoomOut className="h-4 w-4 sm:h-5 sm:w-5" />
                ) : (
                  <ZoomIn className="h-4 w-4 sm:h-5 sm:w-5" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleSlideshow}
                aria-label={isPlaying ? "Pause slideshow" : "Start slideshow"}
                title={isPlaying ? "Pause slideshow" : "Start slideshow"}
                className={`rounded p-2 transition-colors cursor-pointer ${
                  isPlaying
                    ? "bg-white/20 text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 sm:h-5 sm:w-5" />
                ) : (
                  <Play className="h-4 w-4 sm:h-5 sm:w-5" />
                )}
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className={`rounded p-2 transition-colors cursor-pointer ${
                  isFullscreen
                    ? "bg-white/20 text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {isFullscreen ? (
                  <Minimize className="h-4 w-4 sm:h-5 sm:w-5" />
                ) : (
                  <Maximize className="h-4 w-4 sm:h-5 sm:w-5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowThumbnails((prev) => !prev)}
                aria-label="Toggle thumbnails"
                title="Toggle thumbnails"
                className={`rounded p-2 transition-colors cursor-pointer ${
                  showThumbnails
                    ? "bg-white/20 text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Grip className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                title="Close (Esc)"
                className="ml-1 rounded p-2 text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </div>
          </div>

          {/* Center Stage + Prev/Next Arrows */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-12 sm:px-20 py-4">
            {total > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous image"
                className="absolute left-2 sm:left-5 z-20 rounded-full p-2.5 text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-7 w-7 sm:h-9 sm:w-9 stroke-[1.75]" />
              </button>
            )}

            <div
              onClick={(e) => {
                if (isZoomed) {
                  e.stopPropagation();
                  setIsZoomed(false);
                }
              }}
              className={`flex items-center justify-center transition-transform duration-300 ${
                isZoomed ? "scale-150 sm:scale-[1.85] cursor-zoom-out" : "cursor-zoom-in"
              }`}
            >
              <img
                key={activeCert.id}
                src={activeCert.image}
                alt={activeCert.title}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleZoom();
                }}
                className="max-h-[68vh] sm:max-h-[72vh] w-auto max-w-full bg-[#ECE9E2] p-2 sm:p-3 object-contain shadow-2xl"
              />
            </div>

            {total > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Next image"
                className="absolute right-2 sm:right-5 z-20 rounded-full p-2.5 text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-7 w-7 sm:h-9 sm:w-9 stroke-[1.75]" />
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Filmstrip */}
          {showThumbnails && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="z-20 bg-black/85 border-t border-white/10 px-3 py-2.5"
            >
              <div className="mx-auto flex max-w-full items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-0.5">
                {certificates.map((cert, index) => {
                  const active = index === activeIndex;
                  return (
                    <button
                      key={cert.id}
                      ref={(el) => {
                        thumbRefs.current[index] = el;
                      }}
                      type="button"
                      onClick={() => {
                        setIsZoomed(false);
                        setActiveIndex(index);
                      }}
                      aria-label={`View ${cert.title}`}
                      className={`relative h-12 w-16 sm:h-14 sm:w-20 shrink-0 overflow-hidden border-2 transition-all cursor-pointer ${
                        active
                          ? "border-[#0BA6DB] opacity-100 scale-105"
                          : "border-transparent opacity-55 hover:opacity-90"
                      }`}
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-cover bg-white"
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
