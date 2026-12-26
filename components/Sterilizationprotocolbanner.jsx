import Link from "next/link";

export default function SterilizationProtocolBannerSection({
  title = "Sterilization Protocol",
  bgImage = "https://www.missionsmile.net/wp-content/uploads/2025/09/our_mission_banner_img.webp",
  bgAlt = "Dr. Angshuman Bhattacharya receiving Invisalign certificate",
}) {
  return (
    <section className="relative w-full bg-white">
      {/* Full-width image wrapper with natural height (no crop, no blur, no side gaps) */}
      <div className="relative w-full">
        <img
          src={bgImage}
          alt={bgAlt}
          className="block h-auto w-full"
        />

        {/* Bottom Gradient Breadcrumb Bar */}
        <div className="absolute inset-x-0 -bottom-5 z-20 px-4 sm:px-6 lg:px-10">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-[8px] bg-[linear-gradient(90deg,#0FC0D8_0%,#0BA6DB_100%)] px-4 py-3 text-white shadow-sm sm:px-6 sm:py-5">
            <h1 className="text-sm font-medium tracking-wide sm:text-base">
              {title}
            </h1>

            <nav
              aria-label="Breadcrumb"
              className="flex shrink-0 items-center gap-1.5 text-xs text-white/95 sm:text-[13px]"
            >
              <Link
                href="/"
                className="underline-offset-2 transition-opacity hover:opacity-85 hover:underline"
              >
                Home
              </Link>
              <span aria-hidden="true">&gt;&gt;</span>
              <span className="font-medium">{title}</span>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
