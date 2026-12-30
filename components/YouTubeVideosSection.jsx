"use client";

import React from "react";

const YOUTUBE_VIDEOS = [
  {
    id: "1",
    title: "Use of Orthodontic Wax",
    videoId: "F6OGyVeGiWQ",
  },
  {
    id: "2",
    title: "Clinical Work Video",
    videoId: "b6X-Kvr2faQ",
  },
  {
    id: "3",
    title: "Relief from A Broken Orthodontic Wire",
    videoId: "_vWCUAs-5YI",
  },
  {
    id: "4",
    title: "How Invisalign Works",
    videoId: "G-mRmWibvFI",
  },
  {
    id: "5",
    title: "Endodontic Work",
    videoId: "1y85Y9gaqOw",
  },
  {
    id: "6",
    title: "Brushing with Interdental Brushes During Braces Treatment",
    videoId: "PwawPy77KrM",
  },
  {
    id: "7",
    title: "Brushing Demonstration Video",
    videoId: "FOQvPcCA3aY",
  },
  {
    id: "8",
    title: "Brushing and Flossing with Braces",
    videoId: "R2jiztRk0zc",
  },
  {
    id: "9",
    title: "Sterilization Protocol",
    videoId: "I1qA7ZOrCBA",
  },
  {
    id: "10",
    title: "Session on Temporo Mandibular Joint",
    videoId: "NM5Q3pW0R0k",
  },
  {
    id: "11",
    title: "Talk Session",
    videoId: "jesXlWiL6YA",
  },
];

export default function YouTubeVideosSection({ videos = YOUTUBE_VIDEOS }) {
  return (
    <section className="w-full bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => {
            const watchUrl = `https://www.youtube.com/watch?v=${video.videoId}`;
            const thumbnailUrl = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;

            return (
              <a
                key={video.id}
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${video.title} on YouTube`}
                className="group flex flex-col items-center text-center"
              >
                {/* Thumbnail + Red YouTube Play Badge */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <img
                    src={thumbnailUrl}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex h-11 w-16 items-center justify-center rounded-[10px] bg-[#FF0000]/95 shadow-md transition-transform duration-200 group-hover:scale-110">
                      <svg
                        viewBox="0 0 24 24"
                        className="ml-0.5 h-6 w-6 fill-white"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                </div>

                {/* Video Title */}
                <h3 className="mt-3 max-w-[92%] text-[14px] font-normal leading-snug text-gray-700 transition-colors group-hover:text-[#29ABE2] sm:text-[15px]">
                  {video.title}
                </h3>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
