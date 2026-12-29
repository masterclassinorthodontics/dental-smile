"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const VIDEO_SLIDES = [
  {
    id: "testimonial-1",
    src: "https://www.missionsmile.net/wp-content/uploads/2025/12/Dr-Fouziya-course-feature-video.mp4",
    poster: "/images/ortho-testimonial-1-poster.jpg",
    title: "Orthodontic Masterclass participant testimonial 1",
    autoPlay: true,
  },
  {
    id: "testimonial-2",
    src: "https://www.missionsmile.net/wp-content/uploads/2026/03/Advanced-Orthodontic-Course-March-2026-overall-video-with-testimonial.mp4",
    poster: "/images/ortho-testimonial-2-poster.jpg",
    title: "Orthodontic Masterclass participant testimonial 2",
    autoPlay: false,
  },
  {
    id: "testimonial-3",
    src: "https://www.missionsmile.net/wp-content/uploads/2026/04/WhatsApp-Video-2026-04-25-at-11.05.03-AM.mp4",
    poster: "/images/ortho-testimonial-3-poster.jpg",
    title: "Orthodontic Masterclass participant testimonial 3",
    autoPlay: false,
  },
  {
    id: "testimonial-4",
    src: "https://www.missionsmile.net/wp-content/uploads/2026/03/Advanced-Orthodontic-Course-March-2026-overall-video-with-testimonial.mp4",
    poster: "/images/ortho-testimonial-4-poster.jpg",
    title: "Orthodontic Masterclass participant testimonial 4",
    autoPlay: false,
  },
];

const TRANSITION_MS = 520;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function OrthodonticVideoTestimonialsSection({
  slides = VIDEO_SLIDES,
  videoClassName = "h-[340px] w-full object-cover sm:h-[380px]",
}) {
  const carouselRef = useRef(null);
  const trackRef = useRef(null);
  const cardRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const pendingResetRef = useRef(null); // "next" | "prev" | null
  const stepRef = useRef(0);
  const timerRef = useRef(null);

  const [items, setItems] = useState(slides);
  const [activeArrow, setActiveArrow] = useState(null);

  useEffect(() => {
    setItems(slides);
  }, [slides]);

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

  // Synchronously align transform BEFORE the browser paints the reordered DOM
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
      // Next frame: animate from -step back to 0
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          track.style.transition = `transform ${TRANSITION_MS}ms ${EASING}`;
          track.style.transform = "translate3d(0px, 0, 0)";
        });
      });
    }
  }, [items]);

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

  return (
    <section
      id="orthodontic-video-testimonials"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <h2 className="max-w-4xl text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
          Total Duration: 5 Sessions (Per Course) Plus Live Demo On 3D
          Typodonts/ Patients As Applicable
        </h2>

        <div ref={carouselRef} className="relative mt-8">
          <button
            type="button"
            onClick={slidePrev}
            aria-label="Previous video testimonial"
            aria-pressed={activeArrow === "left"}
            className={`absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-white shadow-md transition cursor-pointer ${
              activeArrow === "left"
                ? "bg-black"
                : "bg-[#0095da] hover:bg-[#007bb5]"
            }`}
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
          </button>

          <div className="overflow-hidden pb-1">
            <div
              ref={trackRef}
              className="flex gap-5 [transform:translate3d(0px,0,0)] [backface-visibility:hidden] will-change-transform"
            >
              {items.map((slide, idx) => (
                <div
                  key={slide.id}
                  ref={idx === 0 ? cardRef : null}
                  data-video-card
                  className="w-full shrink-0 overflow-hidden bg-black sm:w-[calc((100%-2.5rem)/3)]"
                >
                  <video
                    src={slide.src}
                    poster={slide.poster}
                    title={slide.title}
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className={slide.className || videoClassName}
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={slideNext}
            aria-label="Next video testimonial"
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
  );
}
