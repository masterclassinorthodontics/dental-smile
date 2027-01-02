"use client";

import Link from "next/link";

const CONFERENCES = [
  "WFO World Orthodontic Conference 2025, Brazil",
  "Mid-Year Convention of IOS Europe",
  "Indian Orthodontic Society Conferences across India",
  "AIIMS New Delhi 2025",
  "Manav Rachna Dental College, Ghaziabad 2025",
  "Patna Orthodontic Study Group 2025",
  "Keynote Speaker, IOS Vizag 2025and many others ......",
];

const FEATURED_BLOGS = [
  {
    id: 1,
    slug: "undeniable-benefits-of-a-root-canal-treatment",
    title: "Dental Inlays and Onlays: What Can You Expect for Precise Tooth Restoration?",
    image:
      "https://www.missionsmile.net/wp-content/uploads/2026/12/root-canal-treatment-in-kolkata-768x500.webp",
  },
  {
    id: 2,
    slug: "how-to-protect-sensitive-teeth-from-cold-in-winter",
    title:
      "Faciomaxillary Treatment: How It Helps with Jaw Alignment & TMJ Disorders?",
    image:
      "https://www.missionsmile.net/wp-content/uploads/2026/12/sensitive-teeth-protection-tips-in-winter-768x500.webp",
  },
  {
    id: 3,
    slug: "clear-aligners-vs-braces-what-to-expect",
    title:
      "The Undeniable Benefits of A Root Canal Treatment You Can’t Ignore",
    image:
      "https://www.missionsmile.net/wp-content/uploads/2026/12/best-endodontist-in-Kolkata-768x500.jpg",
  },
];

export default function DoctorBioAndBlogsSection({
  blogs = FEATURED_BLOGS,
}) {
  return (
    <section className="w-full bg-white py-14 sm:py-16 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        {/* Top Portion: Biography */}
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-[26px] leading-snug text-[#1F205E]">
            Professor Dr. Angshuman Bhattacharya – Founder &amp; Director,
            Mission Smile Dental Hospital
          </h2>

          <div className="mt-7 space-y-5 text-[12px] sm:text-[14px] leading-[1.2] text-[#5A606A]">
            <p>
              Professor{" "}
              <strong className="font-semibold text-[#4B525C]">
                Dr. Angshuman Bhattacharya
              </strong>{" "}
              completed his{" "}
              <strong className="font-semibold text-[#4B525C]">
                Bachelor of Dental Surgery (BDS)
              </strong>{" "}
              from the renowned{" "}
              <strong className="font-semibold text-[#4B525C]">
                Manipal College of Dental Sciences
              </strong>
              . He went on to pursue a{" "}
              <strong className="font-semibold text-[#4B525C]">
                Master&apos;s Degree in Orthodontics and Dentofacial Orthopedics
              </strong>{" "}
              from the prestigious{" "}
              <strong className="font-semibold text-[#4B525C]">
                AIIMS, New Delhi
              </strong>
              , one of India&apos;s highest centres of medical excellence.
              <br />
              To further refine his expertise, he completed his{" "}
              <strong className="font-semibold text-[#4B525C]">
                Diplomate of National Board (DNB)
              </strong>{" "}
              in Orthodontics under the{" "}
              <strong className="font-semibold text-[#4B525C]">
                Ministry of Health &amp; Family Welfare, Government of India
              </strong>
              .
            </p>

            <p>
              Dr. Angshuman has served for many years as a{" "}
              <strong className="font-semibold text-[#4B525C]">
                Professor of Orthodontics
              </strong>
              , Post-Graduate Instructor, and PG Guide at the{" "}
              <strong className="font-semibold text-[#4B525C]">
                Buddha Institute of Dental Sciences, Patna
              </strong>
              , training numerous orthodontists across the country. He is a{" "}
              <strong className="font-semibold text-[#4B525C]">
                Fellow of the World Federation of Orthodontists (WFO)
              </strong>{" "}
              and an{" "}
              <strong className="font-semibold text-[#4B525C]">
                International Member of the American Association of Orthodontists
                (AAO)
              </strong>
              . He has also had the rare honour of being a{" "}
              <strong className="font-semibold text-[#4B525C]">
                Senior Consultant Orthodontist to the Royal Family of Bhutan
              </strong>
              .
            </p>

            <p>
              Over the past two decades, he has been associated as a Senior
              Consultant with leading healthcare institutions including{" "}
              <strong className="font-semibold text-[#4B525C]">
                Apollo Gleneagles Hospital, Kolkata
              </strong>
              , and{" "}
              <strong className="font-semibold text-[#4B525C]">
                Jigme Dorji Wangchuck National Referral Hospital, Thimphu, Bhutan
              </strong>
              . He is presently a{" "}
              <strong className="font-semibold text-[#4B525C]">
                Senior Consultant Orthodontist at Manipal Hospitals, Kolkata
              </strong>
              , in addition to consulting at several reputed multi-specialty
              dental centres in the city.
            </p>

            <p>
              Dr. Angshuman is the{" "}
              <strong className="font-semibold text-[#4B525C]">
                Founder and Director of Mission Smile Dental Hospital, Kolkata
              </strong>
              , with branches in{" "}
              <strong className="font-semibold text-[#4B525C]">
                Ballygunge
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-[#4B525C]">
                Girish Park
              </strong>
              . Today, Mission Smile is one of the{" "}
              <strong className="font-semibold text-[#4B525C]">
                largest private dental hospitals in Eastern India
              </strong>
              , equipped with{" "}
              <strong className="font-semibold text-[#4B525C]">
                6-chair individual operatories
              </strong>
              , a{" "}
              <strong className="font-semibold text-[#4B525C]">
                full-fledged in-house Orthodontic Laboratory
              </strong>
              , and advanced digital dentistry facilities.
            </p>

            <p>
              A pioneer of technology integration, Dr. Angshuman introduced{" "}
              <strong className="font-semibold text-[#4B525C]">
                CBCT (Cone Beam CT) imaging
              </strong>{" "}
              to Kolkata over a decade ago. He founded{" "}
              <strong className="font-semibold text-[#4B525C]">
                Pioneer Scans
              </strong>
              , a dedicated Dental Imaging Centre, which expanded to{" "}
              <strong className="font-semibold text-[#4B525C]">
                five centres across Kolkata in 2025
              </strong>{" "}
              and continues to grow rapidly. He is also the innovator behind{" "}
              <strong className="font-semibold text-[#4B525C]">
                Denlife
              </strong>
              , India&apos;s{" "}
              <strong className="font-semibold text-[#4B525C]">
                first organised Medical Emergency Kit for dental clinics
              </strong>
              , now used in reputed hospitals and dental practices across the
              country.
            </p>

            <p>
              Dr. Angshuman is a{" "}
              <strong className="font-semibold text-[#4B525C]">
                Platinum Invisalign Provider
              </strong>
              , felicitated at the{" "}
              <strong className="font-semibold text-[#4B525C]">
                Align India Forum 2025 in Chennai
              </strong>{" "}
              where he presented his widely applauded clinical cases. A respected
              academician and speaker, he has lectured widely at national and
              international platforms, including , Align global Singapore,
              Mid year IOS Orthodontic convention in Europe in the past
            </p>

            <ul className="space-y-1 text-[13px] sm:text-[14px] font-semibold text-[#2B303A]">
              {CONFERENCES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p>
              With over{" "}
              <strong className="font-semibold text-[#4B525C]">
                25 years of clinical experience
              </strong>
              , Dr. Angshuman Bhattacharya is widely recognised for his
              excellence in{" "}
              <strong className="font-semibold text-[#4B525C]">
                clear aligner therapy, advanced orthodontics, CBCT-guided
                diagnosis, and complex craniofacial treatment planning
              </strong>{" "}
              and all conventional and nonconventional braces therapies. His
              vision continues to shape the growth of{" "}
              <strong className="font-semibold text-[#4B525C]">
                Mission Smile Dental Hospital
              </strong>{" "}
              and elevate the standards of orthodontic care in Eastern India.
            </p>
          </div>
        </div>

        {/* Bottom Portion: 3-Column Deep-Blue Blog Cards */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {blogs.map((post) => (
            <article
              key={post.id}
              className="group rounded-[8px] bg-[#0B2D8E] p-4 sm:p-5 text-white flex flex-col justify-between shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative block w-full aspect-[768/500] overflow-hidden bg-[#14399E]"
                >
                  <img
                    src={post.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover scale-110 blur-md opacity-35"
                    loading="lazy"
                  />
                  <img
                    src={post.image}
                    alt={post.title}
                    className="relative z-10 h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </Link>

                <h3 className="mt-5 text-[18px] sm:text-[16px] font-medium leading-[1.45] text-[#fff]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-sky-200 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
              </div>

              <div className="mt-6">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center justify-center rounded-[4px] bg-[#2575FC] hover:bg-[#0350D2] duration-800 ease-out px-6 py-2.5 text-xs sm:text-[13px] font-normal text-white transition-colors"
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
