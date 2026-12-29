import React from "react";

export default function PatientCommunicationInfoSection() {
  return (
    <section
      id="patient-communication-mastery"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="px-6 sm:px-4">
        {/* Title & Subtitle */}
        <div className="space-y-4 text-center">
          <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[34px]">
            Patient Communication Mastery
          </h2>
          <h3 className="text-xl font-bold text-left leading-snug text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
            Accelerating Dental Practice Growth Through Trust &amp; Confidence
            (Full day Course)
          </h3>
        </div>

        <div className="mt-12 space-y-14 sm:space-y-16">
          {/* Row 1: Course Overview (Left) / Image (Right) */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-3.5 lg:col-span-6">
              <h4 className="text-xl font-bold text-[#1d2d5c] sm:text-2xl">
                Course Overview
              </h4>

              <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                Communicate with patients effectively, and your dental practice will grow, fast!
              </p>

              <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                There is no magic involved! Patients today insist beyond clinical expertise. They look for dentists who are clear about what they do, empathetic to their problems and experts at connecting with them.
              </p>

              <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                And that is what you learn from this course. Curated with care from success stories and real-life experiences, it teaches you how to communicate strategically, giving you actionable insights.When you connect better with patients, you can project yourself as a caring, confident dental practitioner. You can brand yourself much better and of course, get more cases.
              </p>

              <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                This is a course for all. Whether you are an expert clinician or a fresh graduate, it will help you. Be a master at patient interactions. Make lasting impressions, grow your professional practice – beyond your imagination!
              </p>
            </div>

            <div className="lg:col-span-6">
              <img
                src="https://www.missionsmile.net/wp-content/uploads/2025/10/patient-communication.webp"
                alt="Dentist reviewing clinical notes with a patient during consultation"
                loading="lazy"
                className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
              />
            </div>
          </div>

          {/* Row 2: Image (Left) / What You'll Learn Part 1 (Right) */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 lg:order-1 lg:sticky">
              <img
                src="https://www.missionsmile.net/wp-content/uploads/2026/12/dentist-patient-communication-mastery-Kolkata.webp"
                alt="Clinician walking a patient through treatment options on a tablet"
                loading="lazy"
                className="h-[320px] w-full rounded-sm object-cover shadow-sm sm:h-[390px]"
              />
            </div>

            <div className="space-y-4 lg:col-span-6 lg:order-2">
              <h4 className="text-xl font-bold text-[#1d2d5c] sm:text-2xl">
                What You&apos;ll Learn
              </h4>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  How to Communicate with Patients
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  You can understand patient psychology, how they view dentists and how you can project yourself a confident, reliable, calm and expert dental professional.
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Understanding Body Language and Beyond
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Know how patients perceive different gestures, postures, eye contact and even spaces, and how these can impact their comfort and confidence about your practice.
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Voice Cues
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Find out how to modulate your voice and tone to convey confidence, empathy and reassurance, and connect with patients.
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Speaking What They Want to Hear
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Be an expert at making complex clinical terms simple for patients, without appearing to belittle their intelligence
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Using Proper Words and Phrases
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Learn how to make them feel confident, and not skeptical about your practice, with the right words and phrases. Make your conversations reflect positivity.
                </p>
              </div>
            </div>
          </div>

          {/* Row 3: What You'll Learn Part 2 (Left) / Sticky Image (Right) */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 lg:col-span-6">
              <h4 className="text-xl font-bold text-[#1d2d5c] sm:text-2xl">
                What You&apos;ll Learn
              </h4>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Listening and Responding Smartly
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Show empathetic listening and responses, displaying your awareness of patients’ problems.
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Dealing with Difficult, Anxious Patients
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Learn how to manage patients who behave in a difficult or anxious way, relaxing them with professional techniques.
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Connecting with Parents and Guardians (Pediatric Focus)
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Know the strategies for effective communication and interaction with pediatric patients and their parents or guardians.
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Delivering Proper Treatment Plans
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Learn how to present cases and discuss about obtaining consents in a way that patients understand and accept properly.
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Dealing with Conflicts and Complaints
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Find out how to spot chances from past negative experiences of patients and make them loyal to your practice.
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Confidence Building with Live Role-play Sessions
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Be a spontaneous, confident dental professional by communicating with actor patients and guardians in simulated clinical settings.
                </p>
              </div>

              <div className="space-y-0.5">
                <h5 className="text-base font-bold text-gray-900 sm:text-[17px]">
                  Ensuring Smooth Communication from Patients
                </h5>
                <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
                  Know how to draw proper responses from your patients, with your front desk, assistants, and junior doctors aiding the communication process
                </p>
              </div>
            </div>

            <div className="self-start lg:sticky lg:top-24 lg:col-span-6">
              <img
                src="https://www.missionsmile.net/wp-content/uploads/2026/12/dentist-patient-communication-mastery-Kolkata.webp"
                alt="Clinician taking notes during a one-on-one patient discussion"
                loading="lazy"
                className="h-[460px] w-full rounded-sm object-cover object-top shadow-sm sm:h-[580px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
