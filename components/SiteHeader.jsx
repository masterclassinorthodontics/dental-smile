"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, User } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "Our Clinic", href: "/about/clinic" },
      { label: "Doctor Profile", href: "/about/doctors" },
      { label: "Technology", href: "/about/technology" },
    ],
  },
  {
    label: "Orthodontics",
    children: [
      { label: "Invisalign Aligners", href: "/orthodontics/invisalign" },
      { label: "Braces", href: "/orthodontics/braces" },
    ],
  },
  {
    label: "Implants",
    children: [
      { label: "Single Tooth Implants", href: "/implants/single" },
      { label: "Full Mouth Rehabilitation", href: "/implants/full-mouth" },
    ],
  },
  {
    label: "Other Dental Services",
    children: [
      { label: "Root Canal Treatment", href: "/services/rct" },
      { label: "Cosmetic Dentistry", href: "/services/cosmetic" },
      { label: "Pediatric Dentistry", href: "/services/pediatric" },
    ],
  },
  {
    label: "International Patient",
    children: [
      { label: "Travel & Stay", href: "/international/travel" },
      { label: "Virtual Consultation", href: "/international/consultation" },
    ],
  },
  {
    label: "Workshops",
    children: [
      { label: "Upcoming Workshops", href: "/workshops/upcoming" },
      { label: "Past Events", href: "/workshops/past" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

function DropdownCaret({ className = "h-2.5 w-2.5" }) {
  return (
    <svg
      viewBox="0 0 10 6"
      className={`${className} fill-current`}
      aria-hidden="true"
    >
      <path d="M0 0h10L5 6 0 0z" />
    </svg>
  );
}

function SocialIcon({ name }) {
  switch (name) {
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.8V22h3.3z" />
        </svg>
      );
    case "Twitter":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.6.8-2.5 1a3.9 3.9 0 0 0-6.7 3.6A11.2 11.2 0 0 1 4.2 4.8a3.9 3.9 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.8-.5v.1a3.9 3.9 0 0 0 3.2 3.9c-.6.2-1.2.2-1.8.1a3.9 3.9 0 0 0 3.7 2.7A7.9 7.9 0 0 1 2 18.6 11.1 11.1 0 0 0 8 20.4c7.2 0 11.2-6 11.2-11.2v-.5c.8-.6 1.4-1.3 1.8-2.8z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M6.9 8.5H3.8V19h3.1V8.5zM5.3 4a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM20.2 13c0-3-1.6-4.7-4.1-4.7-1.9 0-2.7 1-3.2 1.8V8.5h-3V19h3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V19h3.6v-6z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 2 12a30 30 0 0 0 .4 4.8 2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 22 12a30 30 0 0 0-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm8.2 2H8A4 4 0 0 0 4 8v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4zm-4 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zm5.8-2.6a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1z" />
        </svg>
      );
    default:
      return null;
  }
}

const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://facebook.com", bg: "bg-[#1877F2]" },
  { name: "Twitter", href: "https://twitter.com", bg: "bg-[#1DA1F2]" },
  { name: "LinkedIn", href: "https://linkedin.com", bg: "bg-[#0A66C2]" },
  { name: "YouTube", href: "https://youtube.com", bg: "bg-[#FF0000]" },
  {
    name: "Instagram",
    href: "https://instagram.com",
    bg: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
  },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);

  const isActive = (href) => (href ? pathname === href : false);

  return (
    <header className="w-full bg-white text-[#222] shadow-xs">
      {/* Top Bar */}
      <div className="border-b border-gray-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          {/* Left: Provider Image + Social Icons */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link href="/" className="shrink-0">
              <Image
                src="/images/platinum-provider.png"
                alt="Platinum Invisalign Provider"
                width={170}
                height={52}
                className="h-11 w-auto object-contain"
                priority
              />
            </Link>

            <div className="flex items-center gap-1.5">
              {SOCIAL_LINKS.map(({ name, href, bg }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-white transition-transform hover:scale-105 ${bg}`}
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Blog + Phone */}
          <div className="flex items-center gap-5 text-sm font-medium text-gray-800">
            <Link
              href="/blog"
              className="flex items-center gap-2 transition-colors hover:text-[#0099DB]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0099DB] text-white">
                <User className="h-3.5 w-3.5" />
              </span>
              <span>Blog</span>
            </Link>

            <a
              href="tel:+918981222220"
              className="flex items-center gap-2 transition-colors hover:text-[#0099DB]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0099DB] text-white">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span className="tracking-wide">+91 89812 22220</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Nav Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Left: Main Brand Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/mission-smile-logo.png"
            alt="Mission Smile"
            width={165}
            height={64}
            className="h-14 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);

            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href || "/"}
                  className={`text-[14px] font-normal transition-colors ${
                    active
                      ? "text-[#0099DB]"
                      : "text-gray-700 hover:text-[#0099DB]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div key={item.label} className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-1 py-2 text-[14px] font-normal text-gray-700 transition-colors group-hover:text-[#0099DB]"
                >
                  <span>{item.label}</span>
                  <DropdownCaret className="h-2 w-2 transition-transform duration-150 group-hover:rotate-180" />
                </button>

                {/* Dropdown Menu */}
                <div className="invisible absolute left-0 top-full z-50 min-w-56 translate-y-1 rounded-md border border-gray-100 bg-white py-2 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className={`block px-4 py-2 text-sm transition-colors ${
                        pathname === sub.href
                          ? "bg-sky-50 text-[#0099DB]"
                          : "text-gray-700 hover:bg-gray-50 hover:text-[#0099DB]"
                      }`}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-md border border-gray-200 p-2 text-gray-700 hover:bg-gray-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 lg:hidden">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              if (!item.children) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href || "/"}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-md px-3 py-2 text-sm ${
                        isActive(item.href)
                          ? "bg-sky-50 font-medium text-[#0099DB]"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const isExpanded = openMobileGroup === item.label;

              return (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileGroup(isExpanded ? null : item.label)
                    }
                    className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <span>{item.label}</span>
                    <DropdownCaret
                      className={`h-2.5 w-2.5 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <ul className="mt-1 space-y-1 pl-6">
                      {item.children.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-md px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#0099DB]"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
