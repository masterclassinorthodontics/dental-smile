"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";

const DEFAULT_PROTOCOL = {
  heading: "Our 7-Step Dental Sterilization Protocol",
  intro:
    "At Mission Smile Dental Hospital, patient safety is our highest priority. We follow a strict 7-step international sterilization protocol to ensure every instrument used in your treatment is 100% safe, hygienic, and contamination-free.",
  video: {
    videoId: "I1qA7ZOrCBA",
    title: "Sterilization Protocol - Mission Smile Dental Centre",
    channel: "MISSION SMILE",
  },
  steps: [
    {
      number: 1,
      title: "Pre-Cleaning & Chairside Disinfection",
      description:
        "All used instruments are immediately wiped, rinsed, and placed in disinfectant solutions to remove blood, saliva, and debris.",
      images: [
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/Pre-Cleaning-Chairside-Disinfection-300x300.jpg", alt: "Dental chair disinfection" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/2.Pre-Cleaning-Chairside-Disinfection-300x189.jpg", alt: "Chairside wiping with disinfectant" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/3.Pre-Cleaning-Chairside-Disinfection-300x200.jpg", alt: "Pre-cleaning instrument transfer" },
      ],
    },
    {
      number: 2,
      title: "Ultrasonic Cleaning",
      description:
        "Instruments are placed in an ultrasonic cleaner where high-frequency vibrations remove microscopic debris from hinges and hard-to-reach areas.",
      images: [
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/1.Ultrasonic-Cleaning-300x157.jpg", alt: "Ultrasonic tank tray" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/2.Ultrasonic-Cleaning-300x236.jpg", alt: "Ultrasonic cleaning unit" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/3.Ultrasonic-Cleaning-300x125.png", alt: "Cavitation cleaning diagram" },
      ],
    },
    {
      number: 3,
      title: "Manual Scrubbing & Rinsing",
      description:
        "After ultrasonic cleaning, instruments are scrubbed under running water to eliminate any remaining particles.",
      images: [
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/1.Manual-Scrubbing-Rinsing-300x169.png", alt: "Rinsing instruments at sink" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/2.Manual-Scrubbing-Rinsing.jpg", alt: "Instrument cleaning guide" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/3.Manual-Scrubbing-Rinsing-300x199.jpg", alt: "Manual scrubbing in sink" },
      ],
    },
    {
      number: 4,
      title: "Drying & Inspection",
      description:
        "Instruments are dried thoroughly and inspected for cleanliness, rust, damage, and functionality.",
      images: [
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/1.Drying-Inspection-300x300.png", alt: "Drying cabinet trays" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/2.Drying-Inspection-248x300.png", alt: "Inspection drying chamber" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/3.Drying-Inspection-300x169.png", alt: "Inspected dental instruments" },
      ],
    },
    {
      number: 5,
      title: "Instrument Packaging in Sterile Pouches",
      description:
        "Each instrument set is packed in medical-grade sterilization pouches with colour indicators that confirm successful autoclaving.",
      images: [
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/1.Instrument-Packaging-in-Sterile-Pouches.jpg", alt: "Sterilization pouch roll box" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/2.Instrument-Packaging-in-Sterile-Pouches-300x300.jpg", alt: "Sealed sterilization pouch" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/3.Instrument-Packaging-in-Sterile-Pouches-300x300.jpg", alt: "Packaged dental instruments" },
      ],
    },
    {
      number: 6,
      title: "Autoclave Sterilization (Class B Vacuum Autoclave)",
      description:
        "We sterilize all instruments in a Class B autoclave, the highest international standard. The autoclave uses steam under pressure to eliminate bacteria, viruses, spores, and fungi.",
      images: [
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/1.Autoclave-Sterilization-300x193.jpg", alt: "Class B vacuum autoclave chamber" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/2.Autoclave-Sterilization-300x300.jpg", alt: "Digital autoclave unit" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/3.Autoclave-Sterilization-300x208.jpg", alt: "Loading pouches into autoclave" },
      ],
    },
    {
      number: 7,
      title: "Sterile Storage & Tracking",
      description:
        "After sterilization, pouches are stored in a dust-free UV chamber. Every pouch carries a date, batch number, and clinician name to ensure complete traceability.",
      images: [
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/1.Sterile-Storage-Tracking-217x300.jpg", alt: "UV disinfection storage cabinet" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/2.Sterile-Storage-Tracking-300x300.jpg", alt: "Dual UV storage chamber" },
        { src: "https://www.missionsmile.net/wp-content/uploads/2025/12/3.Sterile-Storage-Tracking-300x268.jpg", alt: "Sterile steel instrument tray" },
      ],
    },
  ],
  infectionControl: {
    heading: "Highest Level of Infection Control",
    items: [
      "6-step hand hygiene protocol",
      "Disposable barriers for each patient",
      "High-volume suction for aerosols",
      "Surface disinfection between all patients",
      "Use of PPE: masks, gloves, shields, gowns",
    ],
    standardsNote:
      "At Mission Smile, we follow the strict protocols recommended by CDC, ADA, OSHA, and Indian Dental Association (IDA) to ensure the safety of every patient. Spore test and fumigation are done bi monthly to ensure air quality.",
  },
};

export default function SterilizationProtocolSection({
  data = DEFAULT_PROTOCOL,
}) {
  const [playVideo, setPlayVideo] = useState(false);
  const [thumbQuality, setThumbQuality] = useState("hqdefault");

  const watchUrl = `https://www.youtube.com/watch?v=${data.video.videoId}`;
  const embedUrl = `https://www.youtube.com/embed/${data.video.videoId}?autoplay=1&rel=0`;
  const thumbnailUrl = `https://img.youtube.com/vi/${data.video.videoId}/${thumbQuality}.jpg`;

  return (
    <section className="w-full bg-white pt-14 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Centered Heading & Intro */}
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-[34px]">
            {data.heading}
          </h2>
          <p className="mt-2.5 text-left text-xs leading-relaxed text-gray-600 sm:text-[14px]">
            {data.intro}
          </p>
        </div>

        {/* Video Embed / Facade */}
        <div className="mt-8 overflow-hidden rounded-sm bg-neutral-900 shadow-sm">
          <div className="relative aspect-video w-full">
            {playVideo ? (
              <iframe
                src={embedUrl}
                title={data.video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <div className="relative h-full w-full">
                <img
                  src={thumbnailUrl}
                  alt={data.video.title}
                  onError={() => {
                    if (thumbQuality === "hqdefault") {
                      setThumbQuality("mqdefault");
                    }
                  }}
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/55" />

                {/* Top-left channel bar */}
                <div className="absolute left-3 top-3 flex items-center gap-2.5 text-white">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0BA6DB] text-[10px] font-bold">
                    MS
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-medium sm:text-sm">
                      {data.video.title}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-white/80">
                      {data.video.channel}
                    </p>
                  </div>
                </div>

                {/* Center play trigger */}
                <button
                  type="button"
                  onClick={() => setPlayVideo(true)}
                  aria-label={`Play ${data.video.title}`}
                  className="group absolute inset-0 flex items-center justify-center"
                >
                  <span className="flex h-12 w-16 items-center justify-center rounded-xl bg-[#FF0000] text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-white" />
                  </span>
                </button>

                {/* Bottom-right external YouTube link */}
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 rounded bg-black/80 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-black"
                >
                  Watch on YouTube
                </a>
              </div>
            )}
          </div>
        </div>

        {/* 7-Step Protocol Blocks */}
        <div className="mt-12 space-y-12 sm:mt-14 sm:space-y-14">
          {data.steps.map((step) => (
            <article key={step.number}>
              <h3 className="text-lg font-medium text-gray-900 sm:text-[22px]">
                {step.number}. {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-600 sm:text-[13px]">
                {step.description}
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-end sm:gap-3">
              {step.images.map((img, idx) => (
                <div
                  key={`${step.number}-${idx}`}
                  className="w-full overflow-hidden rounded-sm bg-white sm:w-auto sm:shrink-0"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="block h-auto w-full object-contain sm:h-[100%] sm:w-auto sm:max-w-[100%]"
                  />
                </div>
              ))}
            </div>
            </article>
          ))}
        </div>

        {/* Highest Level of Infection Control */}
        <div className="mt-16 pt-2">
          <h3 className="text-xl font-normal text-gray-900 sm:text-[24px]">
            {data.infectionControl.heading}
          </h3>

          <ul className="mt-4 space-y-2.5 text-xs text-gray-900 sm:text-[14px]">
            {data.infectionControl.items.map((item) => (
              <li key={item} className="leading-snug">
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-4 text-xs leading-relaxed text-gray-800 sm:text-[13px]">
            {data.infectionControl.standardsNote}
          </p>
        </div>
      </div>
    </section>
  );
}
