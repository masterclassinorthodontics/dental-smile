"use client";

import React from "react";

export default function ExperiencedDentists() {
  return (
    <section className="w-full bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Centered Heading */}
        <h2 className="text-center text-2xl font-light tracking-tight text-gray-800 sm:text-3xl md:text-[36px]">
          Experienced Dentists and Specialist Care at Mission Smile
        </h2>

        {/* 2-Column Layout */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Tall / Portrait Image */}
          <div className="w-full overflow-hidden rounded-sm bg-gray-100 lg:col-span-5">
            <img
              src="/images/dr-angshuman-bhattacharya.webp"
              alt="Dr. Angshuman Bhattacharya"
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Right: Doctor Bio */}
          <div className="w-full text-left lg:col-span-7">
            <h3 className="text-xl font-bold text-[#1f1b5c] sm:text-2xl">
              Dr. Angshuman Bhattacharya
            </h3>

            <p className="mt-4 text-[15px] font-normal leading-relaxed text-gray-800">
              Dr. Angshuman Bhattacharya is a renowned dentist in Kolkata, known
              for his expertise in advanced orthodontic care. Recognized as a
              leading dental doctor near Kolkata, he specializes in treating
              teeth misalignment using cutting-edge techniques like CBCT
              technology, Invisalign, and all other forms of braces like
              straight wire technique, self ligating, ceramic etc.
            </p>

            <p className="mt-4 text-[15px] font-normal leading-relaxed text-gray-800">
              As the Founder &amp; Director of Mission Smile Dental Clinic, he
              leads a team of skilled professionals offering personalized
              treatments. A senior consultant in top hospitals, he focuses on
              non-invasive and minimally invasive solutions for optimal results.
              His dedication to innovation has made him a trusted dentist in
              Kolkata.
            </p>

            <div className="mt-5 space-y-1 text-[15px] text-gray-900">
              <p>
                <span className="font-normal">Experience:</span> 25 years +
              </p>
              <p>
                <span className="font-normal">Languages:</span> Bengali, English,
                Hindi
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
