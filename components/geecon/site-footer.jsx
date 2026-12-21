"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { footerLinks } from "../../lib/home-data";
import { RevealGroup, RevealItem } from "./reveal";

/* Original footer columns — headings and links come from lib/home-data */
const columns = [
  { key: "services", title: "Services" },
  { key: "products", title: "Products & Solutions" },
  { key: "about", title: "About Geecon" },
  { key: "popular", title: "Popular Links" },
];

function FooterColumn({ title, links }) {
  return (
    <div className="h-full rounded-[22px] border border-white/25 bg-white/[0.08] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_20px_40px_-24px_rgba(15,10,80,0.7)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/[0.12] sm:p-7">
      <h4 className="text-[19px] font-extrabold tracking-[-0.01em] text-white">{title}</h4>
      <span aria-hidden className="mt-2.5 block h-[3px] w-14 rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300" />
      <ul className="mt-5 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="group inline-flex items-start gap-2 text-[14px] leading-5 text-white/90 transition-colors hover:text-cyan-200"
            >
              <ChevronRight
                size={15}
                strokeWidth={2.2}
                className="mt-[2px] shrink-0 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-200"
              />
              <span className="min-w-0 break-words">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Global footer: four glass link cards + copyright, on every public page. */
export function SiteFooter() {
  const pathname = usePathname() || "/";

  // The admin panel has its own layout
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="gx-footer-bg relative mt-auto overflow-hidden text-white">
      {/* glowing waves (top-right and bottom-left, as in the reference) */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="gx-fw1" x1="0" x2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.6" stopColor="#a5f3fc" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="gx-fw2" x1="1" x2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.6" stopColor="#a5f3fc" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <path d="M0 60 C360 0 760 10 1100 30 S1380 20 1440 0 V0 H0Z" fill="#ffffff" fillOpacity="0.05" />
        <path d="M720 40 C960 20 1220 40 1440 0" fill="none" stroke="url(#gx-fw1)" strokeWidth="2" />
        <path d="M860 70 C1080 40 1300 60 1440 24" fill="none" stroke="url(#gx-fw1)" strokeWidth="1" opacity="0.6" />
        <path d="M0 440 C200 400 420 430 720 490" fill="none" stroke="url(#gx-fw2)" strokeWidth="2" />
        <path d="M0 480 C220 440 460 460 700 520" fill="none" stroke="url(#gx-fw2)" strokeWidth="1" opacity="0.6" />
      </svg>
      <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-cyan-300/25 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-1/2 -translate-x-1/2 rounded-full bg-fuchsia-500/25 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Four glass link cards */}
        <RevealGroup className="grid gap-5 pb-10 pt-12 sm:grid-cols-2 sm:pt-14 lg:grid-cols-4 lg:gap-6" stagger={0.08}>
          {columns.map((col) => (
            <RevealItem key={col.key} className="h-full">
              <FooterColumn title={col.title} links={footerLinks[col.key]} />
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Copyright (centered) */}
        <div className="relative py-6">
          <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          <p className="text-center text-[14px] font-medium text-white/90">
            © 2026 Geecon Technology. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
