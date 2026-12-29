"use client";


const DEFAULT_EMERGENCY_COURSE_DATA = {
  resumeLabel: "Mail Your Resume Here:",
  resumeEmail: "msdckolkata@gmail.com",
  intro: {
    beforeLink:
      "During medical emergencies, every second counts. This is why staying prepared with the right skills and to-do is very important. It can save a life. That’s exactly what our ",
    linkLabel: "medical emergency program",
    linkHref: "/medical-emergency-management-courses-kolkata",
    afterLink:
      " helps people with. At Mission Smile Dental Centre, we offer one of the best medical emergency management courses in Kolkata, arming people with the right knowledge and procedural techniques that they can deploy during any kind of medical emergency.",
  },
  courseHeading: "Our Medical Emergency Management Course in Kolkata",
  courseParagraph: {
    beforeLink: "While we're a ",
    linkLabel: "premier dental clinic",
    linkHref: "/",
    afterLink:
      ", at Mission Smile Dental Centre, our commitment has always been to enable patients with better health and happier life. We believe in promoting an infrastructure where everyone is healthy. Our medical emergency management course in Kolkata syncs with that same vision. We train people to efficiently deal with medical emergencies and help the person in question until adequate medical help arrives. The course has a wide scope, covering everything from trauma emergencies and wound management to cardiac and respiratory emergencies. We have a large team of experts who flex years of experience in their respective fields. They have trained thousands of medical students and common people to effectively deal with medical emergencies. Keeping aside the theoretical curriculum, we take a more practical approach to ensure people know not just what to do but also how they can do it.",
  },
  video: {
    src: "https://www.missionsmile.net/wp-content/uploads/2026/01/Medical-Emergency-Course-video_compressed.mp4",
    poster: "/images/medical-emergency-cpr-poster.jpg",
    title: "CPR and AED training demonstration at Mission Smile Dental Centre",
    badgeText: "Mission Smile",
  },
};

export default function MedicalEmergencyCourseSection({
  data = DEFAULT_EMERGENCY_COURSE_DATA,
}) {
  return (
    <section
      id="medical-emergency-course"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="px-6 sm:px-4">
        {/* Centered Email Header */}
        <h2 className="text-center text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-3xl lg:text-[32px]">
          {data.resumeLabel}{" "}
          <a
            href={`mailto:${data.resumeEmail}`}
            className="text-[#0069BD] hover:underline"
          >
            {data.resumeEmail}
          </a>
        </h2>

        {/* Full-Width Intro Paragraph */}
        <p className="mt-6 text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
          {data.intro.beforeLink}
          <a
            href={data.intro.linkHref}
            className="text-[#0069BD] underline-offset-2 hover:underline"
          >
            {data.intro.linkLabel}
          </a>
          {data.intro.afterLink}
        </p>

        {/* Exact 50 / 50 Split Row */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Half (50%): Heading + Single Paragraph */}
          <div className="w-full space-y-4">
            <h3 className="text-2xl font-bold leading-snug text-[#1d2d5c] sm:text-[26px]">
              {data.courseHeading}
            </h3>

            <p className="text-[13.5px] leading-relaxed text-gray-800 sm:text-[14.5px]">
              {data.courseParagraph.beforeLink}
              <a
                href={data.courseParagraph.linkHref}
                className="text-[#0069BD] underline-offset-2 hover:underline"
              >
                {data.courseParagraph.linkLabel}
              </a>
              {data.courseParagraph.afterLink}
            </p>
          </div>

          {/* Right Half (50%): Centered Vertical Video */}
          <div className="flex w-full justify-center">
            <div className="relative w-full overflow-hidden bg-white">
              <video
                src={data.video.src}
                poster={data.video.poster}
                title={data.video.title}
                autoPlay
                loop
                controls
                muted
                playsInline
                preload="metadata"
                className="aspect-[6/4] w-full object-contain"
              >
                Your browser does not support the video tag.
              </video>

              {data.video.badgeText && (
                <div className="pointer-events-none absolute bottom-11 right-3 rounded bg-black/70 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {data.video.badgeText}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
