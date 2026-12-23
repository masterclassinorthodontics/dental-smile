"use client";

import React from "react";

const CREDENTIALS = [
  {
    id: 1,
    title: "Bachelor of Dental Surgery",
    subtitle: "Manipal College of Dental Sciences",
  },
  {
    id: 2,
    title: "Master’s in Orthodontics & Dentofacial Orthopedics",
    subtitle: "AIIMS, New Delhi",
  },
  {
    id: 3,
    title: "Diplomate of National Board in Orthodontics",
    subtitle: "Ministry of Health and Family Welfare, India",
  },
];

const EXPERIENCE_ROWS = [
  [
    {
      id: "exp-1",
      title: "Professor in Orthodontics, Postgraduate Instructor & PG Guide",
      subtitle: "Buddha Institute of Dental Sciences, Patna",
    },
    {
      id: "exp-2",
      title: "Senior Consultant Orthodontist",
      subtitle: "Royal Family of Bhutan",
    },
    {
      id: "exp-3",
      title: "Senior Consultant Orthodontist",
      subtitle: "Apollo Gleneagles Hospital, Kolkata",
    },
  ],
  [
    {
      id: "exp-4",
      title: "Senior Consultant Orthodontist",
      subtitle: "Jigme Dorji Wangchuk National Referral Hospital, Thimphu, Bhutan",
    },
    {
      id: "exp-5",
      title: "Senior Consultant Orthodontist",
      subtitle: "Medica Hospitals, Kolkata",
    },
    {
      id: "exp-6",
      title: "Founder & Director",
      subtitle: "Mission Smile Dental Clinic, Kolkata",
    },
    {
        id: "exp-7",
        title: "American Association of Orthodontists (AAO)",
        subtitle: "Member since 2022",
    },
    {
        id: "exp-8",
        title: "World Federation of Orthodontists (WFO)",
        subtitle: "Member since 2022",
    }
  ],
];

// const MEMBERSHIPS = [
//   {
//     id: "mem-1",
//     title: "American Association of Orthodontists (AAO)",
//     subtitle: "Member since 2022",
//   },
//   {
//     id: "mem-2",
//     title: "World Federation of Orthodontists (WFO)",
//     subtitle: "Member since 2022",
//   },
// ];

export default function CredentialsAndExperience() {
  return (
    <section className="w-full bg-white py-4 sm:py-6">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Credentials */}
        <div>
          <h2 className="text-center text-2xl font-bold tracking-tight text-[#1f1b5c] sm:text-3xl md:text-[32px]">
            Credentials
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 text-center md:grid-cols-3">
            {CREDENTIALS.map((item) => (
              <div key={item.id} className="flex flex-col items-center">
                <h3 className="max-w-sm text-[17px] font-bold leading-snug text-[#1f1b5c] sm:text-[18px]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] font-normal leading-relaxed text-gray-800">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Experience */}
        <div className="mt-12 sm:mt-14">
          <h2 className="text-center text-2xl font-bold tracking-tight text-[#1f1b5c] sm:text-3xl md:text-[32px]">
            Professional Experience
          </h2>

          <div className="mt-8 space-y-9">
            {EXPERIENCE_ROWS.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid grid-cols-1 gap-x-10 gap-y-8 text-center md:grid-cols-3"
              >
                {row.map((item) => (
                  <div key={item.id} className="flex flex-col items-center">
                    <h3 className="max-w-sm text-[17px] font-bold leading-snug text-[#1f1b5c] sm:text-[18px]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-xs text-[14px] font-normal leading-relaxed text-gray-800">
                      {item.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            ))}

            {/* Centered 2-Item Memberships Row */}
            {/* <div className="mx-auto grid max-w-4xl grid-cols-1 gap-x-12 gap-y-8 pt-1 text-center sm:grid-cols-2">
              {MEMBERSHIPS.map((item) => (
                <div key={item.id} className="flex flex-col items-center">
                  <h3 className="max-w-sm text-[17px] font-bold leading-snug text-[#1f1b5c] sm:text-[18px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] font-normal leading-relaxed text-gray-800">
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
