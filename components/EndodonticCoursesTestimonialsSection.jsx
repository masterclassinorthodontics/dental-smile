"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const VIDEO_SLIDES = [
  {
    id: "endo-testimonial-1",
    src: "https://www.missionsmile.net/wp-content/uploads/2025/12/Endodontic-Training-Courses-Testimonial-5.mp4",
    poster: "/images/endo-testimonial-1-poster.jpg",
    title: "Endodontic Courses participant testimonial 1",
    autoPlay: true,
  },
  {
    id: "endo-testimonial-2",
    src: "https://www.missionsmile.net/wp-content/uploads/2025/12/Endo-workshop-testimonial-1.mp4",
    poster: "/images/endo-testimonial-2-poster.jpg",
    title: "Endodontic Courses participant testimonial 2",
    autoPlay: true,
  },
  {
    id: "endo-testimonial-3",
    src: "https://www.missionsmile.net/wp-content/uploads/2025/12/Endodontic-Training-Courses-Testimonial-2.mp4",
    poster: "/images/endo-testimonial-3-poster.jpg",
    title: "Endodontic Courses participant testimonial 3",
    autoPlay: true,
  },
  {
    id: "endo-testimonial-4",
    src: "https://www.missionsmile.net/wp-content/uploads/2025/12/Endo-workshop-testimonial-3.mp4",
    poster: "/images/endo-testimonial-4-poster.jpg",
    title: "Endodontic Courses participant testimonial 4",
    autoPlay: true,
  },
  {
    id: "endo-testimonial-5",
    src: "https://www.missionsmile.net/wp-content/uploads/2025/12/Endo-workshop-testimonial-4.mp4",
    poster: "/images/endo-testimonial-5-poster.jpg",
    title: "Endodontic Courses participant testimonial 5",
  }
];

const TRANSITION_MS = 520;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function EndodonticCoursesTestimonialsSection({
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
  const [activeArrow, setActiveArrow] = useState(null); // "left" | "right" | null

  useEffect(() => {
    setItems(slides);
  }, [slides]);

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

  // Synchronously align transform before paint on circular queue rotation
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

  const getStepSize = () => {
    const cardWidth = cardRef.current
      ? cardRef.current.getBoundingClientRect().width
      : 360;
    return cardWidth + 20; // matches gap-5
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
      id="endodontic-courses-testimonials"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Centered Heading */}
        <h2 className="text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
          Endodontic Courses Testimonial
        </h2>

        {/* Carousel Wrapper */}
        <div ref={carouselRef} className="relative mt-8">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={slidePrev}
            aria-label="Previous endodontic video testimonial"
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
            {/* 3-Column Circular Sliding Video Track */}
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
                    autoPlay={slide.autoPlay ?? true}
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

          {/* Right Arrow */}
          <button
            type="button"
            onClick={slideNext}
            aria-label="Next endodontic video testimonial"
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
