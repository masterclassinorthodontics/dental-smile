"use client";

const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Dr. Angshuman Bhattacharya",
    role: "Head of Orthodontics & Dentofacial Orthopedics",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/09/angshuman.webp",
    bio: "Professor Dr. Angshuman Bhattacharya completed his Bachelor of Dental Surgery (BDS) from the renowned Manipal College of Dental Sciences. He went on to pursue a Master's Degree in Orthodontics and Dentofacial Orthopedics from the prestigious AIIMS, New Delhi, one of India's highest centres of medical excellence. To further refine his expertise, he completed his Diplomate of National Board (DNB) in Orthodontics under the Ministry of Health & Family Welfare, Government of India.",
  },
  {
    id: 2,
    name: "Dr. Shruti Agarwal",
    role: "",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/09/shruti_img.webp",
    bio: "Dr. Shruti is one of the most competent dentists around and has a special interest in aesthetic and cosmetic dentistry. Her core competence is single visit root canal treatments. Her professionalism with time and patient interaction is commendable. A fine blend of modern and latest technology use with her experience is her forte. She has received many a awards at national level in her academic years. Constant upgrading of her dental skills by attending conferences and hands on has given her an edge. With a specific up gradation on digital dentistry , biomimetic restoration and cosmetic smile designing she has served many patients with satisfactory results",
  },
  {
    id: 3,
    name: "Mrs. Purnima Biswas",
    role: "Head of PR",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/09/purnima.webp",
    bio: "With an instinctive understanding of people and communication, Purnima Biswas leads the Public Relations vertical at Mission Smile with clarity, warmth, and purpose. She is the bridge between our brand and the community—shaping narratives, strengthening relationships, and ensuring that every message reflects our values of trust, care, and excellence. Purnima brings a rare blend of strategic thinking and empathetic communication, making her an invaluable force behind Mission Smile’s growing public presence. Her work ensures that every story we tell resonates, inspires, and truly represents who we are.",
  },
  {
    id: 4,
    name: "Dr. Debarshi Banerjee, BDS",
    role: "Head of Operations – Mission Smile",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/Dr.-Debarshi-Banerjee.jpeg",
    bio: "Dr. Debarshi Banerjee oversees the operations of Mission Smile with precision, discipline, and a deep commitment to patient-centric care. A skilled clinician with extensive administrative insight, he ensures that every centre functions seamlessly—upholding the highest standards of safety, efficiency, and service excellence. With his structured approach, problem-solving mindset, and unwavering focus on quality, Dr. Banerjee plays a pivotal role in strengthening Mission Smile’s operational backbone. His leadership ensures that our systems run smoothly, our teams stay aligned, and every patient experiences the hallmark Mission Smile standard of care.",
  },
  {
    id: 5,
    name: "Ipsita Das",
    role: "Head of Human Resources – Mission Smile",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/12/Ipsita-Das-scaled.jpg",
    bio: "Ipsita Das leads the Human Resources division at Mission Smile with a balanced blend of empathy, structure, and strategic vision. She is the driving force behind talent development, fostering a work culture built on trust, collaboration, and continuous growth. With her strong understanding of people and organizational dynamics, Ipsita ensures that Mission Smile attracts, nurtures, and retains the right talent. Her leadership helps create an environment where every team member feels valued, supported, and empowered to deliver their best.",
  },
];

export default function OurTeamFacultySection({ members = TEAM_MEMBERS }) {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
  <div className="mx-auto max-w-6xl px-6 sm:px-0">
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 items-stretch sm:grid-cols-2 lg:grid-cols-4">
      {members.map((member) => (
        <article
          key={member.id}
          className="relative flex flex-col items-center pt-14"
        >
          <div className="absolute top-0 z-10 h-36 w-36 overflow-hidden rounded-full border-6 border-white bg-[#F1F6FA] shadow-[1px_1px_1px_1px_#a0a0a0]">
            <img
              src={member.image}
              alt={member.name}
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
          </div>

          <div className="w-full flex-1 rounded-[12px] border border-[#1195a0] bg-[linear-gradient(#7ad4f8_10%,#12dbd4_150%)] px-3 pt-28 pb-24 text-center text-white shadow-sm">
            {/* ... */}
            <h2 className="text-[15px] font-semibold leading-snug">
                  {member.name}
                </h2>
                <p className="mt-1 text-[16px] font-medium leading-snug text-[#000000]">
                  {member.role}
                </p>
                <p className="mt-5 text-[16px] leading-[1.65] text-[#000000] whitespace-pre-line">
                  {member.bio}
                </p>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

  );
}
