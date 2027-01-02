"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, User } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "Our Team", href: "/our-team" },
      { label: "Dr Angshuman Bhattacharya", href: "/dr-angshuman-bhattacharya" },
      { label: "Our Certificates", href: "/our-certificates" },
      { label: "Our Video", href: "/our-videos" },
      { label: "Gallery", href: "/gallery" },
      { label: "doctors-in-media", href: "/doctors-in-media" },
      { label: "Sterilization Protocol", href: "/sterilization-protocol" },
    ],
  },
  {
    label: "Orthodontics",
    children: [
      { label: "Invisible Braces Kolkata", href: "/invisible-braces-kolkata" },
      { label: "Invisalign Kolkata", href: "/invisalign-kolkata" },
      { label: "Clear ALigner Kolkata", href: "/clear-aligner-kolkata" },
      { label: "Dental Braces in Kolkata", href: "/best-dental-braces-in-kolkata" },
      { label: "Orthognathic surgery", href: "/orthognathic-surgery-in-kolkata" },
      { label: "iTero Digital Dental Scan (In-House)", href: "/itero-digital-dental-scans-in-kolkata" },
      { label: "orthodontist-in-kolkata", href: "/orthodontist-in-kolkata" },
    ],
  },
  {
    label: "Implants",
    children: [
      { label: "Dental Implants Kolkata", href: "/best-dental-implants-clinic-in-kolkata" },
      { label: "All on Four Implant", href: "/all-on-4-dental-implants-in-kolkata" },
      { label: "All on Six Implant", href: "/all-on-6-dental-implants-in-kolkata" },
      { label: "Single Dental Implant", href: "/single-dental-implant-in-kolkata" },
      { label: "Digital Dentistry and CBCT", href: "/digital-dentistry-in-kolkata" },
      { label: "Full Mouth Implant", href: "/full-mouth-dental-implants-in-kolkata" },
    ],
  },
  {
    label: "Other Dental Services",
    children: [
      { label: "Root Canal Treatment", href: "/best-root-canal-treatment-in-kolkata" },
      { label: "Faciomaxillary Treatment", href: "/faciomaxillary-treatment-in-kolkata" },
      { label: "Paediatric Dental Care", href: "/pediatric-dentist-in-kolkata" },
      { label: "Cosmetic smile Design", href: "/smile-designing-treatment-in-kolkata" },
      { label: "Teeth Stain Removal Treatment", href: "/teeth-stain-removal-treatment-in-kolkata" },
      { label: "Toothache Treatment", href: "/toothache-treatment-in-kolkata" },
      { label: "Cavity & Tooth Decay Treatment", href: "/cavity-and-tooth-decay-treatment-in-kolkata" },
      { label: "Chipped Tooth", href: "chipped-tooth-treatment-in-kolkata"},
      { label: "Onlay / Inlay Restoration", href: "/dental-inlays-and-onlays-in-kolkata" },
      { label: "Metal Free Crown", href: "/metal-free-dental-crowns-in-kolkata" },
      { label: "N2o Conscious Sedation (In-House)", href: "/nitrous-oxide-sedation-dentistry-in-kolkata" },
      { label: "Oral Medicine & Oral Cancer Screening", href: "/oral-medicine-specialist/" },
      { label: "Dentures", href: "/dentures-in-kolkata" },
      { label: "Periodontal Treatment & Gum Surgery", href: "/periodontal-treatment-gum-surgery-in-kolkata" },
      { label: "Prosthodontics", href: "/best-prosthodontist-specialist-in-kolkata" },
      { label: "Tooth Bleaching", href: "/tooth-bleaching-in-kolkata" },
      { label: "Child Dentistry", href: "/pediatric-dentist-kolkata" },
    ],
  },
  {
    label: "International Patient",
    children: [
      { label: "Dental Tourism", href: "/dental-and-medical-tourism" },
      { label: "Travel Desk Assistance", href: "/international-patient-travel-desk" },
    ],
  },
  {
    label: "Workshops",
    children: [
      { label: "Implantology Courses in Kolkata", href: "/implantology-courses-in-kolkata" },
      { label: "Medical Emergency Management Courses", href: "/medical-emergency-management-courses" },
      { label: "Orthodontic Finishing Program", href: "/orthodontic-finishing-program" },
      { label: "Patient Communication Mastery", href: "/dental-patient-communication-mastery-course" },
      { label: "Endodontic training courses in Kolkata", href: "/endodontic-training-courses-in-kolkata" },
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

const DRAWER_DURATION_MS = 300;

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileMounted, setMobileMounted] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);
  const closeTimerRef = useRef(null);
  const rafRef = useRef(null);

  const isActive = (href) => (href ? pathname === href : false);

  const openMobileMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMobileMounted(true);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        setMobileVisible(true);
      });
    });
  };

  const closeMobileMenu = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setMobileVisible(false);
    closeTimerRef.current = setTimeout(() => {
      setMobileMounted(false);
    }, DRAWER_DURATION_MS);
  };

  useEffect(() => {
    if (!mobileMounted) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeMobileMenu();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMounted]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <header className="w-full bg-white text-[#222] shadow-xs">
      {/* Top Bar */}
      <div className="border-b border-gray-200">
        <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-2.5">
          {/* Left: Provider Image + Social Icons (social hidden on mobile) */}
          <div className="flex shrink-0 items-center gap-4 sm:gap-6">
            <Link href="/" className="shrink-0">
              <Image
                src="/images/platinum-provider.png"
                alt="Platinum Invisalign Provider"
                width={170}
                height={52}
                className="h-8 w-auto object-contain sm:h-11"
                priority
              />
            </Link>

            <div className="hidden items-center gap-1.5 sm:flex">
              {SOCIAL_LINKS.map(({ name, href, bg }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-white transition-transform hover:scale-105 ${bg} duration-200 ease-in-out hover:-translate-y-[-6px] hover:opacity-70`}
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Blog + Phone */}
          <div className="flex shrink-0 items-center gap-2.5 text-[11px] font-medium text-gray-800 sm:gap-5 sm:text-sm">
            <Link
              href="/blog"
              className="flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#0099DB] sm:gap-2"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0099DB] text-white sm:h-7 sm:w-7">
                <User className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>
              <span>Blog</span>
            </Link>

            <a
              href="tel:+918981222220"
              className="flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#0099DB] sm:gap-2"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0099DB] text-white sm:h-7 sm:w-7">
                <Phone className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>
              <span className="tracking-tight sm:tracking-wide">
                +91 89812 22220
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Nav Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3">
        {/* Left: Main Brand Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/mission-smile-logo.png"
            alt="Mission Smile"
            width={165}
            height={64}
            className="h-11 w-auto object-contain sm:h-14"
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
                  className={`text-[12px] font-normal transition-colors ${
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
                  className="flex items-center gap-1 py-2 text-[12px] font-normal text-gray-700 transition-colors group-hover:text-[#0099DB]"
                >
                  <span>{item.label}</span>
                  <DropdownCaret className="h-2 w-2 transition-transform duration-150 group-hover:rotate-180" />
                </button>

                {/* Dropdown Menu: inset thin border sits behind hover fill so #0069BD masks the hovered segment */}
                <div className="invisible absolute left-0 top-full z-50 min-w-56 translate-y-1 bg-[#0BA0DC] opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="relative py-2">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1.5 right-1.5 top-1.5 z-0 h-px bg-white/85"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1.5 left-1.5 right-1.5 z-0 h-px bg-white/85"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1.5 left-1.5 top-1.5 z-0 w-px bg-white/85"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1.5 right-1.5 top-1.5 z-0 w-px bg-white/85"
                    />

                    <div className="relative z-10 flex flex-col">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`block px-5 py-2.5 text-[11px] leading-snug transition-colors ${
                            pathname === sub.href
                              ? "bg-[#0069BD] font-medium text-white"
                              : "text-white hover:bg-[#0069BD]"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={openMobileMenu}
          aria-label="Open Menu"
          aria-expanded={mobileVisible}
          className="inline-flex items-center justify-center p-2 text-[#0099DB] transition-opacity hover:opacity-80 lg:hidden"
        >
          <Menu className="h-7 w-7 stroke-[2.5]" />
        </button>
      </div>

      {/* Slide-In / Slide-Out Mobile Drawer */}
      {mobileMounted && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            onClick={closeMobileMenu}
            aria-hidden="true"
            className={`fixed inset-0 bg-black/40 transition-opacity duration-300 ${
              mobileVisible ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Sliding Panel (right -> left on open, left -> right on close) */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className={`fixed inset-0 overflow-y-auto bg-white transition-transform duration-300 ease-out will-change-transform ${
              mobileVisible ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Curved Red Close Badge at Top-Right */}
            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close Menu"
              className="fixed right-0 top-0 z-50 flex h-16 w-16 items-start justify-end rounded-bl-full bg-[#FF0000] p-3 text-white shadow-md transition-opacity hover:opacity-90"
            >
              <X className="h-6 w-6 stroke-[2.5]" />
            </button>

            <div className="px-6 pb-10 pt-5">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="inline-block"
              >
                <Image
                  src="/images/mission-smile-logo.png"
                  alt="Mission Smile"
                  width={150}
                  height={58}
                  className="h-12 w-auto object-contain"
                />
              </Link>

              <ul className="mt-8 space-y-4">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);

                  if (!item.children) {
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href || "/"}
                          onClick={closeMobileMenu}
                          className={`inline-block text-[15px] transition-colors ${
                            active
                              ? "font-medium text-[#0099DB]"
                              : "text-[#222222] hover:text-[#0099DB]"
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
                        aria-expanded={isExpanded}
                        className="flex items-center gap-2 text-left text-[15px] text-[#222222] hover:text-[#0099DB]"
                      >
                        <span>{item.label}</span>
                        <DropdownCaret
                          className={`h-2.5 w-2.5 text-[#333333] transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <ul className="mt-2 space-y-2 border-l border-sky-200 pl-4">
                          {item.children.map((sub) => (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                onClick={closeMobileMenu}
                                className={`block py-1 text-[13px] ${
                                  pathname === sub.href
                                    ? "font-medium text-[#0099DB]"
                                    : "text-gray-600 hover:text-[#0099DB]"
                                }`}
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

              <div className="mt-7 flex items-center gap-2.5">
                {SOCIAL_LINKS.map(({ name, href, bg }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform hover:scale-105 ${bg}`}
                  >
                    <SocialIcon name={name} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
