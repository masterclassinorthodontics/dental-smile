import React from "react";

const DEFAULT_BLOGS = [
  {
    id: "root-canal-pain-to-relief",
    title:
      "From Pain to Relief: What Specialists Want You to Know About Root Canals",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/10/Know-About-Root-Canal-Treatment-768x432-1.jpg",
    alt: "What you need to know about root canals",
    href: "/blogs/root-canal-pain-to-relief",
  },
  {
    id: "beyond-the-smile",
    title: "Beyond the Smile: How Oral Health Shapes Your Whole Body",
    image: "https://www.missionsmile.net/wp-content/uploads/2025/10/How-Oral-Health-Shapes-Your-Whole-Body-768x432-1.jpg",
    alt: "Beyond the smile: how oral health shapes your whole body",
    href: "/blogs/beyond-the-smile",
  },
  {
    id: "root-canal-cost-kolkata",
    title: "How Much Does Root Canal Treatment Cost in Kolkata?",
    image: "https://www.missionsmile.net/wp-content/uploads/2024/11/Root-Canal-Treatment-Cost-in-Kolkata.jpg",
    alt: "How much does root canal treatment cost in Kolkata",
    href: "/blogs/root-canal-cost-kolkata",
  },
];

export default function DentalBlogsSection({
  heading = "",
  blogs = DEFAULT_BLOGS,
}) {
  return (
    <section className="w-full bg-white py-2 sm:py-2">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {heading && (
          <h2 className="mb-8 text-center text-2xl font-bold tracking-tight text-[#1d2d5c] sm:text-3xl">
            {heading}
          </h2>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-stretch">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="flex flex-col rounded-[10px] bg-[#0d2f81] p-4 text-white shadow-sm"
            >
              <a
                href={blog.href}
                className="block aspect-[16/9] w-full overflow-hidden rounded-[2px] bg-[#16204b]"
              >
                <img
                  src={blog.image}
                  alt={blog.alt || blog.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </a>

              <div className="flex flex-1 flex-col justify-between p-8 pt-5 pb-2">
                <h3 className="text-left text-[15px] font-normal leading-snug text-white sm:text-[16px]">
                  <a href={blog.href} className="hover:underline">
                    {blog.title}
                  </a>
                </h3>

                <div className="mt-6 flex justify-start">
                  <a
                    href={blog.href}
                    className="inline-flex min-w-[116px] items-center justify-center rounded-[4px] bg-[#1d74f5] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#155fd1]"
                  >
                    Learn more
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
