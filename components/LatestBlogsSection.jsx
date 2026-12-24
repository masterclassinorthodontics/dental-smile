"use client";

import Link from "next/link";
import { User, Calendar, FolderOpen, MessageSquare } from "lucide-react";

const BLOG_POSTS = [
  {
    id: 1,
    slug: "undeniable-benefits-of-a-root-canal-treatment",
    title: "The Undeniable Benefits of A Root Canal Treatment You Can't Ignore",
    image:
      "https://www.missionsmile.net/wp-content/uploads/2026/12/root-canal-treatment-in-kolkata-768x500.webp",
    author: "Mission Smile",
    date: "December 7, 2026",
    categories: "Root Canal Treatment In Kolkata, Uncategorized",
    comments: "0 Comments",
    excerpt:
      "Suffering from a tooth trauma, decay or fracture can be very discomforting. It can affect your daily life and activities...",
  },
  {
    id: 2,
    slug: "how-to-protect-sensitive-teeth-from-cold-in-winter",
    title: "How to Protect Sensitive Teeth from Cold and Temperature Changes in Winter?",
    image:
      "https://www.missionsmile.net/wp-content/uploads/2026/12/sensitive-teeth-protection-tips-in-winter-768x500.webp",
    author: "Mission Smile",
    date: "November 16, 2026",
    categories: "Blog",
    comments: "0 Comments",
    excerpt:
      "When the weather gets too cold, you start feeling the chill in the air and your white pearly whites also feel...",
  },
  {
    id: 3,
    slug: "clear-aligners-vs-braces-what-to-expect",
    title: "From Tooth Infection to Recovery: Expert Care from the Best Endodontist in Kolkata",
    image:
      "https://www.missionsmile.net/wp-content/uploads/2026/12/best-endodontist-in-Kolkata-768x500.jpg",
    author: "Mission Smile",
    date: "October 6, 2026",
    categories: "Endodontics in Kolkata",
    comments: "0 Comments",
    excerpt:
      "Suffering from a tooth infection can be extremely painful. It will cause problems to you while eating, having even simple...",
  },
  {
    id: 4,
    slug: "dental-checkup-checklist-for-families",
    title: "From Teeth Discoloration to Smile Correction: What a Cosmetic Dental Clinic Can Offer?",
    image:
      "https://www.missionsmile.net/wp-content/uploads/2026/11/cosmetic-dental-clinic-kolkata-768x500.jpg",
    author: "Mission Smile",
    date: "September 16, 2026",
    categories: "Cosmetic Style Design",
    comments: "0 Comments",
    excerpt:
      "if you are looking to improve your dental appearance and carry a brilliant smile, you need to approach a top-rated...",
  },
];

export default function LatestBlogsSection({ posts = BLOG_POSTS }) {
  return (
    <section className="w-full bg-[#F4F9FF] py-14 md:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-center text-2xl sm:text-3xl md:text-[34px] font-light text-[#374151] tracking-tight mb-10 md:mb-12">
          Latest Blogs &amp; Information About Dental Treatment
        </h2>

        {/* 2-Column Grid (4 cards total: 2 rows of 2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group bg-[#F7F8F7] border border-[#E5E7EB]/80 overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-md"
            >
              {/* Thumbnail: matches 768x500 WordPress banner ratio */}
              <Link
                href={`/blog/${post.slug}`}
                className="block w-full aspect-[768/500] bg-white overflow-hidden"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </Link>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-[20px] font-normal text-[#4B5563] leading-snug">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#111827] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  {/* Metadata */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#374151]">
                    <span className="inline-flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#111827] shrink-0" />
                      {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#111827] shrink-0" />
                      {post.date}
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#374151]">
                    <span className="inline-flex items-center gap-1">
                      <FolderOpen className="w-3.5 h-3.5 text-[#111827] shrink-0" />
                      {post.categories}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-[#111827] shrink-0" />
                      {post.comments}
                    </span>
                  </div>

                  {/* Excerpt */}
                  <p className="mt-4 text-sm leading-relaxed text-[#374151]">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
