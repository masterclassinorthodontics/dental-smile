import React from "react";

export default function FacultyBioDetailedSection() {
  return (
    <section
      id="faculty-bio-detailed"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="mx-auto px-6 sm:px-4">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-20">
          {/* Portrait Image — edit h-[...] / w-full directly */}
          <div className="self-start lg:sticky lg:top-24 lg:col-span-5">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2026/12/dr-angshuman-bhattacharya.webp"
              alt="Dr. Angshuman Bhattacharya speaking into a microphone"
              loading="lazy"
              className="h-[340px] w-full object-cover object-top sm:h-[530px]"
            />
          </div>

          {/* Bio Paragraphs */}
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              Dr. Angshuman Bhattacharya
            </h2>

            <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
              Prof. Dr. Angshuman Bhattacharya is the respected faculty member of
              our course. He passed out from Manipal College of Dental Sciences,
              with a Bachelors degree in Dental Surgery. Then, he completed his
              Master&apos;s degree in Orthodontics and Dentofacial Orthopedics
              from the prestigious AIIMS, New Delhi.
            </p>

            <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
              His pursuit for higher education saw him complete his Diplomate in
              National Boards (DNB) in Orthodontics from the Ministry of Health
              and Family Welfare.
            </p>

            <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
              For a long time, the Buddha Institute of Dental Sciences Patna had
              the privilege of having Dr. Angshuman as a Professor in
              Orthodontics, Post Graduate instructor and guide. He has been a
              Senior Consultant Orthodontist in Apollo Gleneagles Hospital and
              Jigme Dorji National Referral Hospital, Thimphu, Bhutan.
            </p>

            <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
              Dr. Angshuman is a Fellow of World Federation of Orthodontics and
              International Member of American Association of Orthodontics. Over
              the last decade, he has integrated CBCT technology into his
              practice.
            </p>

            <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
              He introduced Cone Beam CT to dentistry of Kolkata by starting
              Pioneer Scans (A Dental Imaging company) with its branches in
              Howrah, Lake Town and Golpark. He also introduced the first
              organized Medical Emergency Kit for Orthodontic and dental clinics
              under the name Denlife, which is being used pan-India.
            </p>

            <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
              He was felicitated in Align India Forum 2023, in Mumbai in 2024
              and in Chennai in 2025. He received this accolade in recognition
              for achieving Platinum status in India as a Invisalign Provider.
              Dr. Angshuman has lectured in Orthodontics in several platforms and
              has chaired many important sessions including international
              conferences.
            </p>

            <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
              Dr. Angshuman has a total clinical experience of 25 years. Presently, he is a senior consultant associated with several reputed dental hospitals in Kolkata, including the Medica Hospitals. He is the founder and director of Mission Smile, Kolkata at Ballygunge, a dental care facility that is equipped with 6 chair individual operatories and complete modern Orthodontic Lab set up.
            </p>

            <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                Mission Smile is honored to have Dr. Angshuman Bhattacharya as the eminent faculty member of its Patient Communication Mastery Course. Enroll in this program and be an expert at communicating with patients, learning from Dr. Angshuman himself.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
