"use client";

import { Star } from "lucide-react";

const HIGHLIGHTS = [
  "Wide range of dental services,",
  "Patient-centric approach,",
  "Customized treatment plans for each patient,",
  "Friendly, supportive environment,",
  "Highly skilled professionals with specialization",
  "Effective, open communication",
];

export default function OralHealthcareInfoSection() {
  return (
    <section className="w-full bg-white py-12 md:py-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto space-y-10 text-[#1F2937]">
        {/* Section 1 */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#333333] tracking-tight mb-4">
            Complete Oral Healthcare for Every Stage of Life
          </h2>
          <div className="space-y-3.5 text-[14.5px] sm:text-[15px] leading-relaxed text-[#2D2D2D]">
            <p>
              Mission Smile Dental Care, a{" "}
              <strong className="font-semibold text-[#111827]">
                comprehensive dental clinic in Kolkata
              </strong>
              , covers oral health care needs for all stages of life. Our family
              dentists can listen to you patiently, diagnose your issues and
              resolve them just as needed. Treatment is effective and designed
              to yield the best outcomes within the shortest possible time.
            </p>
            <p>
              We offer early orthodontics, pediatric dental care and{" "}
              <strong className="font-semibold text-[#111827]">
                preventive treatments
              </strong>{" "}
              for children and patients in their formative years. Advanced
              orthodontics, cosmetic dentistry and restorative treatments benefit
              teens and adults. Seniors can get advanced care, including
              screenings for precancerous conditions, oral medicine, dental
              implants, Periodontal care and more.
            </p>
          </div>
        </div>

        {/* Section 2 */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#333333] tracking-tight mb-4">
            Emergency Dental Care When You Need Immediate Relief
          </h2>
          <div className="space-y-3.5 text-[14.5px] sm:text-[15px] leading-relaxed text-[#2D2D2D]">
            <p>
              When you need emergency dental care in Kolkata, the expertise of
              our dentists can work in your favour. Targeted and highly
              effective, these can provide you with immediate relief. Whether
              you need help with pain relief, chipped or broken teeth, dental
              accidents or toothache arising in the middle of night, you can
              receive fast care from our{" "}
              <strong className="font-semibold text-[#111827]">
                dental speciality clinic
              </strong>
              . We know that dental emergencies can arise at any time and are
              always well-prepared to serve you during your times of need.
            </p>
            <p>
              We can put an immediate end to your painful sensations, acute
              discomfort and other problems. Come to our{" "}
              <strong className="font-semibold text-[#111827]">
                dental clinic Kolkata
              </strong>{" "}
              for quick intervention that can save your damaged or severely
              infected teeth.
            </p>
            <p>
              Benefit from urgent repair services for your fractured or damaged
              teeth, resulting from accidents. For severe toothache that occurs
              abruptly, you can get fast treatment from us at Mission Smile
              Dental Care in Kolkata. Rely on us for all your urgent oral health
              needs; we can assist you with prompt, efficient services.
            </p>
          </div>
        </div>

        {/* Section 3 */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#333333] tracking-tight mb-4">
            Comprehensive Oral Rehabilitation for Long-Term Smile Health
          </h2>
          <div className="space-y-3.5 text-[14.5px] sm:text-[15px] leading-relaxed text-[#2D2D2D]">
            <p>
              From routine check-ups to specialized treatments, you can expect
              everything at our{" "}
              <strong className="font-semibold text-[#111827]">
                dental clinic in Kolkata
              </strong>
              . Mission Smile Dental Care has become one of the most trusted
              service providers in the city, standing out for:
            </p>

            <ul className="space-y-2 py-1">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Star
                    className="w-4 h-4 mt-1 fill-[#1E2A5E] text-[#1E2A5E] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p>
              The dental care providers in our{" "}
              <strong className="font-semibold text-[#111827]">
                dental clinic at Kolkata
              </strong>{" "}
              specialize in various domains, including{" "}
              <strong className="font-semibold text-[#111827]">
                advanced dentistry
              </strong>
              . They keep abreast of all the latest advancements in dental
              practices. Root Canal Treatment, Pediatric Dental Care, Teeth
              Stain Removal Treatment, Faciomaxillary Treatment, Onlay / Inlay
              Restoration, Cavity &amp; Tooth Decay Treatment or any other
              service that you need, we can help you out. <br /><br />
              Visit our dental clinic in Kolkata for comprehensive oral rehabilitation services. Get access to a wide range of dental treatments under one roof at our dental clinic in Kolkata. Backed by the expertise of our physicians, we can preserve your long-term smile health, effectively.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
