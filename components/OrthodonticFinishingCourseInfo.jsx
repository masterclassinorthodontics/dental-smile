"use client";

import React from "react";

export default function OrthodonticCourseModulesSection() {
  return (
    <section
      id="orthodontic-course-modules"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="px-6 sm:px-4">
        {/* Heading */}
        <div className="space-y-5 text-center">
          <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[34px]">
            Orthodontic Finishing Program – Orthodontic Masterclass
          </h2>
          <h3 className="text-xl font-bold text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
            Course Modules
          </h3>
        </div>

        <div className="mt-12 space-y-16 sm:space-y-20">
          {/* Course 1: Text Left / Sticky Images Right */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 lg:col-span-6">
              <div className="space-y-1">
                <h4 className="text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl">
                  Course 1 : Advanced Clear Aligner Techniques
                </h4>
                <p className="text-xl font-bold text-[#1d2d5c] sm:text-2xl">
                  (40,000 INR)
                </p>
              </div>

              <ol className="list-decimal space-y-4 pl-5 text-[13.5px] leading-relaxed text-gray-900 marker:font-semibold marker:text-[#1F205E] sm:text-[18px]">
                <li>
                  Extraction Algorithm with Clear Aligners (crowded cases and
                  extraction , non crowded dentition and extraction cases, large
                  overjets and extraction)
                </li>
                <li>
                  Attachment planning, space management, over engineering
                </li>
                <li>TADs integration with aligners</li>
                <li>Staging in Aligners Treatment</li>
                <li>DBH and its utility in Aligners</li>
                <li>Bio mechanics of Deep bite correction with aligners</li>
                <li>Mesialisation Technique with Clear Aligner</li>
                <li>Intrusion of individual tooth</li>
                <li>Molar scissor bite correction with Clear Aligner</li>
                <li>MA wings mechanics for Functional Appliance integration</li>
                <li>Sequential distalisation (planning)</li>
                <li>How to combine MSE with aligners</li>
                <li>3D control tool usage and planning with Clear Aligner</li>
                <li>
                  Tips and Tricks for success with Aligners in complex cases
                </li>
                <li>3D Control Tool using</li>
                <li>
                  Live demo of certain on going procedures on patient’s @ Mission
                  Smile
                </li>
                <li>Live demo of all lab procedures in Orthodontics</li>
              </ol>
            </div>

            {/* Sticky Image Column — change w-full / h-[...] / aspect-[...] directly */}
            <div className="self-start space-y-0 lg:top-24 lg:col-span-6">
              <img
                src="https://www.missionsmile.net/wp-content/uploads/2026/12/orthodontic-finishing-program-near-me.webp"
                alt="Orthodontist preparing clear aligner setup at clinic desk"
                className="h-[300px] w-full object-contain shadow-sm lg:sticky sm:h-[965px]"
                loading="lazy"
              />
              <video
                src="https://www.missionsmile.net/wp-content/uploads/2026/04/CLINICAL-CASE-PRESENTATION_reduced-file-size.mp4"
                poster="/images/ortho-course-2-poster.jpg"
                title="TADs and orthodontic instruments demonstration"
                controls
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                className="mx-auto h-[460px] w-full rounded-sm lg:sticky bg-black object-cover shadow-sm"
              />
            </div>
          </div>

          {/* Course 2: Sticky Video Left / Text Right */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="self-start lg:sticky lg:top-24 lg:col-span-6 lg:order-1">
              <video
                src="https://www.missionsmile.net/wp-content/uploads/2025/12/IMG_2567.mov"
                poster="/images/ortho-course-2-poster.jpg"
                title="TADs and orthodontic instruments demonstration"
                controls
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                className="mx-auto h-[660px] w-full lg:sticky bg-white object-contain"
              />
            </div>

            <div className="space-y-4 lg:col-span-6 lg:order-2">
              <div className="space-y-1">
                <h4 className="text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl">
                  Course 2 :Advanced Orthodontic Techniques
                </h4>
                <p className="text-xl font-bold text-[#1d2d5c] sm:text-2xl">
                  (40,000 INR)
                </p>
              </div>

              <ol className="list-decimal space-y-4 pl-5 text-[13.5px] leading-relaxed text-gray-900 marker:font-semibold marker:text-[#1F205E] sm:text-[18px]">
                <li>
                  Temporary Anchorage Devices (TADs): Mini implants in
                  Orthodontics: two decades of experience and clinical tips.
                </li>
                <li>IZC Placement</li>
                <li>Buccal Shelf placement</li>
                <li>Engine driven palatal TADs placement</li>
                <li>MSE placement</li>
                <li>Intrusion biomechanics with TADs</li>
                <li>Gummy Smile correction with TADs</li>
                <li>Occlusal can’t correction with TADs</li>
                <li>Retraction with TADs</li>
                <li>Distalisation with TADs</li>
                <li>Mesialisation with TADs</li>
                <li>Management of Impacted Teeth</li>
                <li>
                  How to treat difficult mandibular canines with 3D springs and
                  TAD. A new paradigm
                </li>
                <li>
                  Spring and TAD integration for Maxillary Labial Canine
                  impactions
                </li>
                <li>Palatal Canine disimpaction with Ballista</li>
                <li>Palatal Canine disimpaction with TADs- spring assembly</li>
                <li>Incisor disimpaction</li>
                <li>Multiple anterior teeth disimpaction</li>
                <li>MSE (Maxilla Skeletal Expansion): MARPE: In adults</li>
                <li>How to facilitate opening of sutures with micro osteo perforation</li>
                <li>Anterior maxillary suture loosening to facilitate easy expansion</li>
                <li>Positioning of MSE</li>
                <li>CBCT guided positioning of MSE and MSE Guides</li>
                <li>Turning protocols in MSE</li>
                <li>Reverse Pull headgear/ Face Mask Therapy</li>
                <li>Modified Tandem and treatment protocols with it.</li>
                <li>Alt RAMEC protocol</li>
                <li>Fabrication and Adjustment of Functional Appliances</li>
                <li>Current perspective of Functional Appliance Therapy and its utility in Clinical Practice</li>
                <li>Demo and practice of placing (BS, IZC, TADS spring assembly) on our 3D printed Models of Maxilla and Mandible with our Micro Implant Kit</li>
                <li>Live demo of certain on going procedures on patient’s @ Mission Smile</li>
                <li>Live demo of some lab procedures in Orthodontics in Mission Smile</li>
              </ol>
            </div>
          </div>

          {/* Course 3: Text Left / Sticky Image Right */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 lg:col-span-6">
              <div className="space-y-1">
                <h4 className="text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl">
                  Course 3 : Orthodontics Foundation
                </h4>
                <p className="text-xl font-bold text-[#1d2d5c] sm:text-2xl">
                  (30000/- INR)
                </p>
              </div>

              <ol className="list-decimal space-y-2 pl-5 text-[13.5px] leading-relaxed text-gray-900 marker:font-semibold marker:text-[#1F205E] sm:text-[18px]">
                <li>
                  Bracket Placement and Selection, Innovative Bracket usage
                </li>
                <li>
                  Treatment Planning and Sequencing (extraction planning,
                  Anchorage planning, space closure planning)
                </li>
                <li>
                  Archwire Selection and Sequencing. How to do wire sequencing
                  correctly
                </li>
                <li>Anchorage management in three dimensions</li>
                <li>
                  Management of Open Bites: Open Bite Correction: Which is the
                  best habit breaker?
                </li>
                <li>Management of Deep Bites</li>
                <li>Management of Class II and Class III Malocclusions</li>
                <li>Retention Protocol: What we learnt over the years</li>
                <li>How to avoid round tripping in Clinical Orthodontics?</li>
                <li>Reverse Pull headgear/ Face Mask Therapy</li>
                <li>Modified Tandem and treatment protocols with it</li>
                <li>Alt RAMEC protocol</li>
                <li>Fabrication and Adjustment of Functional Appliances</li>
                <li>
                  Current perspective of Functional Appliance Therapy and its
                  utility in Clinical Practice
                </li>
              </ol>
            </div>

            <div className="self-start lg:sticky lg:top-24 lg:col-span-6">
              <img
                src="https://www.missionsmile.net/wp-content/uploads/2026/12/orthodontic-finishing-program-near-me-1.webp"
                alt="Bracket placement and wire bending on orthodontic typodont model"
                className="h-[340px] w-full rounded-sm object-contain shadow-sm sm:h-[965px]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
