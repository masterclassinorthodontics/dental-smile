import React from "react";
import { Star } from "lucide-react";

export default function EndodonticTrainingWorkshopSection() {
  return (
    <section
      id="endodontic-training-workshop"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="px-6 sm:px-4">
        {/* Centered Title */}
        <h2 className="text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[34px]">
          Endodontic Training Workshop
        </h2>

        {/* Module List */}
        <div className="mt-10 space-y-5">
          <h3 className="text-xl font-bold leading-snug text-[#1d2d5c] sm:text-2xl lg:text-[26px]">
            Endodontic Course Module
          </h3>

          <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[16px]">
            <li className="flex items-start gap-2.5">
              <Star
                className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                aria-hidden="true"
              />
              <span>
                Day 1: Clinical concepts in contemporary modern endodontics.
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <Star
                className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                aria-hidden="true"
              />
              <span>
                Day 2: Learning rubber dam placement on an extracted premolar and
                then hands on access opening and demonstration of rotary
                endodontics.
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <Star
                className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                aria-hidden="true"
              />
              <span>
                Day 3: Access opening on a patient after anesthesia and rubber
                dam application. (1hr. 30 minutes)
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <Star
                className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                aria-hidden="true"
              />
              <span>Day 4 : BMP and irrigation on a patient (1 hr. 30 minutes)</span>
            </li>

            <li className="flex items-start gap-2.5">
              <Star
                className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                aria-hidden="true"
              />
              <span>
                Day 5: Performing obturation in a patient (1 hour 30 minutes)
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <Star
                className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                aria-hidden="true"
              />
              <span>
                Day 6: Crown preparation and impression making (1 hour 30 minutes)
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <Star
                className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                aria-hidden="true"
              />
              <span>
                Day 7: Passive crown cementation process — Method, Choice of
                cements, Do&apos;s and don&apos;ts
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <Star
                className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                aria-hidden="true"
              />
              <span>
                Day 8: How to handle endodontic accidents in a private practice?
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <Star
                className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                aria-hidden="true"
              />
              <span>Day 9: Handling medical emergencies in a dental practice.</span>
            </li>

            <li className="flex items-start gap-2.5">
              <Star
                className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                aria-hidden="true"
              />
              <span>Day 10: Practice Management.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
