import React from "react";
import { Star } from "lucide-react";

export default function EndodonticConceptsAlternatingSection() {
  return (
    <section
      id="endodontic-concepts-alternating"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="space-y-16 px-6 sm:space-y-20 sm:px-4">
        {/* Row 1: Text Left / Video Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              What are Clinical concepts in contemporary modern endodontics?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Biomimetic Principles:
                  </strong>{" "}
                  Focus on preserving tooth structure and using biocompatible
                  materials.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Advanced Imaging (CBCT):
                  </strong>{" "}
                  Utilization of 3D imaging for accurate diagnosis and treatment
                  planning.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    NiTi Rotary Instruments:
                  </strong>{" "}
                  Improved efficiency and safety in canal shaping.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Enhanced Irrigation Techniques:
                  </strong>{" "}
                  Use of sonic/ultrasonic activation for effective cleaning and
                  disinfection.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Regenerative Endodontics:
                  </strong>{" "}
                  Techniques aimed at revitalizing pulp tissue in immature teeth.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <video
              src="https://www.missionsmile.net/wp-content/uploads/2025/12/Endodontic-course-Kolkata.mp4"
              poster="/images/endo-contemporary-poster.jpg"
              title="Contemporary modern endodontics clinical demonstration"
              controls
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="h-[300px] w-full rounded-sm bg-black object-cover shadow-sm sm:h-[360px]"
            />
          </div>
        </div>

        {/* Row 2: Image Left / Text Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 lg:order-1">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2026/01/Rubber-Dam-image_In-Endo-workshop-page.jpg"
              alt="Rubber dam isolation applied during endodontic procedure"
              loading="lazy"
              className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
            />
          </div>

          <div className="space-y-4 lg:col-span-6 lg:order-2">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              What is rubber dam placement in endodontics?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Isolation:
                  </strong>{" "}
                  Prevents saliva contamination during the procedure.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Visibility:
                  </strong>{" "}
                  Enhances the dentist&apos;s ability to see and access the
                  treatment area.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Infection Control:
                  </strong>{" "}
                  Reduces the risk of bacteria entering the root canal system.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Patient Safety:
                  </strong>{" "}
                  Minimizes the risk of swallowing or aspirating debris.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Improved Treatment Outcomes:
                  </strong>{" "}
                  Contributes to higher success rates in endodontic procedures.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Row 3: Text Left / Image Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              What is Access opening on a patient after anesthesia and rubber dam
              application in endodontics?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Purpose:
                  </strong>{" "}
                  To create a pathway to the pulp chamber and root canals for
                  effective treatment.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Location:
                  </strong>{" "}
                  The access opening is typically made on the occlusal or buccal
                  surface of the tooth, depending on the tooth type and anatomy.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Technique:
                  </strong>{" "}
                  Utilizes specific rotary or hand instruments to remove tooth
                  structure carefully, preserving as much healthy dentin as
                  possible.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Identification of Canals:
                  </strong>{" "}
                  Allows for direct visualization and exploration of the root
                  canals to locate the canal orifices.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Preparation for Treatment:
                  </strong>{" "}
                  Facilitates subsequent procedures, such as cleaning, shaping,
                  and filling the canals.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2025/10/module-3.webp"
              alt="Dentist examining a patient during endodontic access opening"
              loading="lazy"
              className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
            />
          </div>
        </div>

        {/* Row 4: Image Left / Text Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 lg:order-1">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2025/10/module-4.webp"
              alt="Clinicians reviewing a dental radiograph for BMP and irrigation planning"
              loading="lazy"
              className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
            />
          </div>

          <div className="space-y-4 lg:col-span-6 lg:order-2">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              What are BMP and irrigation on a patient in endodontics?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Biomechanical Preparation (BMP):
                  </strong>{" "}
                  This process involves cleaning and shaping the root canal to
                  remove infected tissue and prepare it for filling, ensuring
                  the canal is adequately debrided.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Irrigation Purpose:
                  </strong>{" "}
                  Irrigation flushes out debris, bacteria, and toxins during BMP,
                  aiding in the disinfection of the root canal system.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Common Irrigants:
                  </strong>{" "}
                  Sodium hypochlorite, chlorhexidine, and EDTA are frequently
                  used irrigants, each with specific properties like antibacterial
                  action and tissue dissolution.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Irrigation Activation:
                  </strong>{" "}
                  Techniques such as ultrasonic or sonic activation improve the
                  penetration and effectiveness of irrigants.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Safety Precautions:
                  </strong>{" "}
                  Proper irrigation techniques help avoid complications like
                  extrusion of irrigant beyond the apex, which can cause tissue
                  damage.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Row 5: Text Left / Image Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              What is Performing obturation in a patient in endodontics?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Definition:
                  </strong>{" "}
                  Obturation is the process of filling and sealing the cleaned and
                  shaped root canal space to prevent reinfection and promote
                  healing.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Materials Used:
                  </strong>{" "}
                  Gutta-percha, a thermoplastic material, along with sealers, is
                  the most commonly used material for filling the root canal.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Techniques:
                  </strong>{" "}
                  Different techniques are used for obturation, such as cold
                  lateral condensation, warm vertical condensation, and
                  carrier-based systems, depending on the case.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Airtight Seal:
                  </strong>{" "}
                  The goal of obturation is to create an airtight, hermetic seal
                  from the coronal portion of the tooth to the apex to prevent
                  bacterial leakage.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Post-Obturation Care:
                  </strong>{" "}
                  After obturation, the tooth is usually restored with a crown or
                  other dental restoration to ensure structural integrity and
                  long-term success.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2025/10/mtech-dental.jpg"
              alt="Dental team performing root canal obturation procedure"
              loading="lazy"
              className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
            />
          </div>
        </div>

        {/* Row 6: Image Left / Text Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 lg:order-1">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2025/10/assesment.webp"
              alt="Dental students practicing crown preparation and impression making"
              loading="lazy"
              className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
            />
          </div>

          <div className="space-y-4 lg:col-span-6 lg:order-2">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              What is the purpose of crown preparation and impression making in
              endodontics?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Crown Preparation:
                  </strong>{" "}
                  After a root canal treatment, crown preparation involves
                  reducing the tooth structure to create space for a crown, which
                  restores the tooth&apos;s function and strength.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Tooth Structure Shaping:
                  </strong>{" "}
                  The tooth is shaped to have smooth, tapered sides and a flat or
                  contoured top to allow proper fitting of the crown, ensuring
                  long-term durability and aesthetics.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Margins:
                  </strong>{" "}
                  Precise margins are created at the tooth&apos;s base to ensure
                  that the crown fits tightly, preventing bacterial leakage and
                  protecting the underlying tooth structure.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Impression Making:
                  </strong>{" "}
                  Once the tooth is prepared, a detailed impression is taken using
                  materials like silicone or polyvinyl siloxane to capture the
                  exact shape and contours of the prepared tooth.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Temporary Crown:
                  </strong>{" "}
                  While the permanent crown is fabricated in a dental lab, a
                  temporary crown is placed to protect the tooth and maintain
                  function until the final restoration is ready.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Row 7: Text Left / Image Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              Passive crown cementation process in endodontics?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Passive Fit:
                  </strong>{" "}
                  The crown is designed to fit precisely on the prepared tooth
                  without force or pressure, ensuring a snug and accurate
                  placement without damaging the underlying tooth structure.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Surface Preparation:
                  </strong>{" "}
                  Both the inner surface of the crown and the prepared tooth are
                  cleaned and dried. In some cases, the tooth surface may be
                  etched or primed to improve adhesion.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Cement Application:
                  </strong>{" "}
                  Dental cement is applied to the inner surface of the crown.
                  This cement acts as a bonding agent, securing the crown to the
                  tooth while filling any microscopic gaps.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Sealing the Crown:
                  </strong>{" "}
                  The crown is carefully placed on the tooth and gently seated in
                  position using finger pressure or a light tapping tool to
                  ensure proper alignment and fit.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Excess Cement Removal:
                  </strong>{" "}
                  Once the crown is seated and the cement has set, any excess
                  cement is removed to avoid irritation or gum inflammation,
                  ensuring a clean and precise finish.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2025/10/module-3-1.webp"
              alt="Clinician seating and cementing a dental crown on a patient"
              loading="lazy"
              className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
            />
          </div>
        </div>

        {/* Row 8: Image Left / Text Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 lg:order-1">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2025/10/young-woman-getting-dental-treatment.webp"
              alt="Dentist managing an endodontic accident in a private clinic"
              loading="lazy"
              className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
            />
          </div>

          <div className="space-y-4 lg:col-span-6 lg:order-2">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              What is the best way to handle endodontic accidents in a private
              practice?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Stay Calm and Assess:
                  </strong>{" "}
                  Immediately assess the situation carefully to determine the
                  extent of the accident, whether it&apos;s an instrument
                  separation, perforation, or overfilling of material.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Communicate with the Patient:
                  </strong>{" "}
                  Transparently explain the situation to the patient, providing
                  them with information on what happened and the next steps for
                  managing the complication.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Use Specialized Tools:
                  </strong>{" "}
                  In case of issues like instrument separation or perforation,
                  use specialized endodontic tools such as retrieval systems or
                  repair materials like MTA (Mineral Trioxide Aggregate).
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Referral to Specialist:
                  </strong>{" "}
                  For complex or severe accidents, promptly refer the patient to
                  an endodontic specialist (if you are not one) to ensure they
                  receive the appropriate care.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Document and Follow Up:
                  </strong>{" "}
                  Thoroughly document the incident and treatment steps in the
                  patient&apos;s record and schedule follow-up visits to monitor
                  healing and ensure that the problem is resolved.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Row 9: Text Left / Image Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              How to Handle medical emergencies in a dental practice?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Preparedness and Training:
                  </strong>{" "}
                  Ensure that all staff are trained in basic life support (BLS)
                  and emergency protocols, including CPR, choking management,
                  and use of an automated external defibrillator (AED).
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Emergency Kit and Equipment:
                  </strong>{" "}
                  Keep a well-stocked emergency kit with essential medications
                  (e.g., epinephrine, nitroglycerin, glucose, oxygen), along with
                  necessary equipment like oxygen tanks, AEDs, and suction
                  devices, readily accessible.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Recognize Early Signs:
                  </strong>{" "}
                  Be vigilant in recognizing the early signs of medical
                  emergencies such as syncope, allergic reactions, hypoglycemia,
                  or chest pain, and act immediately to prevent escalation.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Emergency Protocol Activation:
                  </strong>{" "}
                  Follow a clear and rehearsed protocol for each type of
                  emergency. This includes stabilizing the patient, calling for
                  emergency services (911), and administering the appropriate
                  care or medication while awaiting paramedics.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Post-Emergency Care and Documentation:
                  </strong>{" "}
                  After the emergency is managed, ensure the patient is stable,
                  provide detailed documentation of the incident, and schedule a
                  follow-up to monitor their condition. This is also crucial for
                  legal and medical record-keeping.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2025/10/dental-chair.webp"
              alt="Clinician demonstrating oral care to a patient during emergency preparedness training"
              loading="lazy"
              className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
            />
          </div>
        </div>

        {/* Row 10: Image Left / Text Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 lg:order-1">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2025/10/assesment.webp"
              alt="Dental trainees practicing clinical workflows for practice management"
              loading="lazy"
              className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
            />
          </div>

          <div className="space-y-4 lg:col-span-6 lg:order-2">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              What is Practice Management in an Endodontic Course?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Business Operations:
                  </strong>{" "}
                  Covers essential aspects of running an endodontic practice,
                  including financial management, staffing, inventory control,
                  and day-to-day operations to ensure efficiency and
                  profitability.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Patient Communication:
                  </strong>{" "}
                  Teaches skills for effective patient interaction, including
                  educating patients on procedures, managing expectations, and
                  handling concerns or complaints with professionalism.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Marketing and Growth:
                  </strong>{" "}
                  Focuses on strategies to attract and retain patients through
                  digital marketing, referral systems, and community outreach to
                  grow the practice.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Legal and Ethical Considerations:
                  </strong>{" "}
                  Emphasizes adherence to legal and ethical standards, including
                  informed consent, record-keeping, and ensuring patient safety
                  and confidentiality.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Clinical Workflow Optimization:
                  </strong>{" "}
                  Provides insights on streamlining clinical processes, from
                  scheduling appointments to treatment planning and
                  post-treatment follow-ups, for an efficient and
                  patient-centered practice.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Row 11: Text Left / Image Right */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[28px]">
              Why Mission Smile Dental Clinic for Endodontic Training Courses?
            </h2>

            <ul className="space-y-2.5 text-[14px] leading-relaxed text-gray-900 sm:text-[15.5px]">
              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Comprehensive Curriculum:
                  </strong>{" "}
                  The course covers key topics such as clinical endodontics, BMP,
                  rubber dam placement, anesthesia, and crown cementation.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Hands-On Learning:
                  </strong>{" "}
                  Students get practical experience by working with patients
                  under supervision.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Experienced Faculty:
                  </strong>{" "}
                  Led by Dr. Shruti Agarwal, an expert with over 20 years of
                  experience.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Modern Techniques:
                  </strong>{" "}
                  Training includes contemporary tools like 3D scanning and
                  rotary endodontics.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Star
                  className="mt-1 h-4 w-4 shrink-0 fill-[#1F205E] text-[#1F205E]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-gray-950">
                    Focused on Practical Skills:
                  </strong>{" "}
                  Emphasizes real-life endodontic challenges and solutions.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://www.missionsmile.net/wp-content/uploads/2025/10/module-3-1.webp"
              alt="Dentist examining a patient at Mission Smile Dental Clinic"
              loading="lazy"
              className="h-[300px] w-full rounded-sm object-cover shadow-sm sm:h-[360px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
