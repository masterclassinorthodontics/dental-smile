"use client";

import React from "react";

const DEFAULT_TRAINING_VIDEOS = [
  {
    id: "training-video-1",
    src: "https://www.missionsmile.net/wp-content/uploads/2025/12/Candidate-testimonial-1.mp4",
    poster: "/images/implantology-training-1-poster.jpg",
    title: "Doctor testimonial after dental implant training at Mission Smile",
  },
  {
    id: "training-video-2",
    src: "https://www.missionsmile.net/wp-content/uploads/2025/12/Implant-course-Start-to-end-video.mp4",
    poster: "/images/implantology-training-2-poster.jpg",
    title: "Implantology hands-on course feedback session",
  },
  {
    id: "training-video-3",
    src: "https://www.missionsmile.net/wp-content/uploads/2026/01/Implant-Course-workshop_January_2026.mp4",
    poster: "/images/implantology-training-3-poster.jpg",
    title: "Dental implant impression and model demonstration",
  },
];

export default function ImplantologyTrainingVideoSection({
  videos = DEFAULT_TRAINING_VIDEOS,
}) {
  return (
    <section
      id="implantology-gallery"
      className="w-full bg-white py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <div
              key={video.id}
              className="overflow-hidden bg-black shadow-sm"
            >
              <video
                src={video.src}
                poster={video.poster}
                title={video.title}
                controls
                muted
                playsInline
                preload="metadata"
                className="aspect-square w-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
