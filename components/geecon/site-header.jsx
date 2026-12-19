"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  ChevronRight,
  Cloud,
  Code2,
  Globe2,
  Mail,
  Menu,
  Phone,
  Server,
  Settings,
  Share2,
  Wrench,
  X,
} from "lucide-react";

import { ThemeToggle } from "./theme-toggle";

/* Original Geecon navigation — labels and routes unchanged */
const navLinks = [
  { label: "HOME", href: "/" },
  {
    label: "SERVICES",
    href: "/services",
    children: [
      { label: "Website Development", href: "/website-development", icon: Code2 },
      { label: "Customised Software Development", href: "/customised-software-development", icon: Settings },
      { label: "VPS/Dedicated Servers", href: "/vps-dedicated-servers", icon: Server },
      { label: "Cloud Services", href: "/cloud-services", icon: Cloud },
      { label: "Social Media Marketing", href: "/social-media-marketing-services", icon: Share2 },
      { label: "Search Engine Optimization", href: "/search-engine-optimization", icon: Globe2 },
      { label: "Software Support & Maintenance", href: "/software-support-maintenance", icon: Wrench },
    ],
  },
  { label: "PRODUCTS", href: "/products" },
  { label: "CLIENTELE & ENGAGEMENT", href: "/clientele-engagement" },
  { label: "CAREERS", href: "/careers" },
  { label: "CONTACT US", href: "/contact" },
];

const serviceLinks = navLinks[1].children;

function isChildActive(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close menus after navigation
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event) => event.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (link) => {
    if (link.children) {
      return pathname === link.href || link.children.some((c) => isChildActive(pathname, c.href));
    }
    return link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
  };

  const openServices = () => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const closeServices = () => {
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 120);
  };

  // The admin panel has its own sidebar + topbar
  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* ---------- Utility bar (original contact links) ---------- */}
      <AnimatePresence initial={false}>
        {!scrolled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="hidden overflow-hidden bg-[#0b1150] text-[12px] text-white/80 md:block dark:bg-[#05081c]"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-6 py-2">
              <Link href="/candidate-screening" className="transition-colors hover:text-white">
                Candidate Screening
              </Link>
              <Link href="/careers" className="transition-colors hover:text-white">
                Apply Current Openings
              </Link>
              <a
                href="mailto:info@geecontechnology.com"
                className="flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail size={13} />
                info@geecontechnology.com
              </a>
              <a href="tel:8655263606" className="flex items-center gap-1.5 transition-colors hover:text-white">
                <Phone size={13} />
                8655263606
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- Main bar (full gradient, glass nav pill) ---------- */}
      <div
        className={`gx-nav-bg relative text-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_14px_40px_-16px_rgba(67,56,202,0.75)]" : ""
        }`}
      >
        {/* light streaks (clipped separately so the dropdown is not cut off) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 120" preserveAspectRatio="none">
          <path d="M-40 118 C260 70 520 128 800 112" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M-40 18 C200 -10 380 40 560 6" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.2" />
          <path d="M1180 120 C1320 80 1460 30 1640 22" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" />
          <path d="M1240 120 C1380 92 1500 60 1640 54" fill="none" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.2" />
        </svg>
        <span className="absolute -top-10 left-1/2 h-24 w-[38%] -translate-x-1/2 rounded-full bg-fuchsia-400/30 blur-3xl" />
        <span className="absolute -bottom-12 right-0 h-24 w-1/4 rounded-full bg-cyan-300/30 blur-3xl" />
        </div>

        <div
          className={`relative mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 transition-[padding] duration-300 sm:px-6 lg:px-8 ${
            scrolled ? "py-2.5" : "py-4"
          }`}
        >
          {/* Logo (original image + wordmark) */}
          <Link href="/" className="group flex min-w-0 items-center gap-3 sm:gap-4" aria-label="Geecon Technology home">
            <span className="relative shrink-0 rounded-2xl bg-white p-1.5 shadow-lg shadow-indigo-950/30 ring-2 ring-white/60 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo-icon-1.png"
                alt="Geecon Technology"
                width={46}
                height={42}
                priority
                className="h-8 w-auto sm:h-9"
              />
            </span>
            <span aria-hidden className="hidden h-11 w-px bg-white/35 min-[400px]:block" />
            <span className="hidden leading-tight min-[400px]:block">
              <span className="block text-[22px] font-extrabold tracking-[0.03em] text-white sm:text-[26px]">GEECON</span>
              <span className="mt-0.5 block text-[8px] font-semibold tracking-[0.16em] text-white/85 sm:text-[9px]">
                SIMPLE SOLUTIONS ENGINEERED FOR EXTREME
              </span>
            </span>
          </Link>

          {/* Desktop navigation in a glass pill */}
          <nav
            aria-label="Main"
            className="hidden items-center gap-0.5 rounded-full border border-white/30 bg-white/10 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_30px_-12px_rgba(30,20,120,0.6)] backdrop-blur-xl lg:flex xl:gap-1"
          >
            {navLinks.map((link) => {
              const active = isActive(link);
              const linkClass = `relative flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2.5 text-[12.5px] font-bold tracking-[0.03em] transition-colors duration-200 xl:px-5 xl:text-[13.5px] ${
                active ? "text-blue-700 dark:text-indigo-700" : "text-white/95 hover:bg-white/15 hover:text-white"
              }`;

              const indicator = active && (
                <motion.span
                  layoutId="gx-nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_8px_20px_-6px_rgba(15,10,80,0.45)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              );

              if (link.children) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={openServices}
                    onMouseLeave={closeServices}
                    onFocus={openServices}
                    onBlur={closeServices}
                  >
                    <Link href={link.href} className={`isolate ${linkClass}`} aria-haspopup="true" aria-expanded={servicesOpen}>
                      {indicator}
                      {link.label}
                      <ChevronDown
                        size={15}
                        strokeWidth={2.5}
                        className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                      />
                    </Link>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.99 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="absolute left-1/2 top-full w-[340px] -translate-x-1/2 pt-4"
                        >
                          <div className="gx-grad-border overflow-hidden rounded-2xl bg-white/95 p-2 shadow-[0_24px_60px_-24px_rgba(30,41,99,0.45)] backdrop-blur-2xl dark:bg-[#0b1030]/95">
                            {link.children.map((child) => {
                              const Icon = child.icon;
                              const childActive = isChildActive(pathname, child.href);
                              return (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  className={`group/item flex items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
                                    childActive
                                      ? "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-200"
                                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.05] dark:hover:text-white"
                                  }`}
                                >
                                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 text-white shadow-sm">
                                    <Icon size={15} strokeWidth={1.9} />
                                  </span>
                                  <span className="min-w-0 flex-1">{child.label}</span>
                                  <ChevronRight
                                    size={14}
                                    className="-translate-x-1 opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100"
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`isolate ${linkClass}`}
                  aria-current={active ? "page" : undefined}
                >
                  {indicator}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Theme + mobile menu button (glass squares) */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <ThemeToggle variant="glass" />
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="gx-mobile-nav"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/35 bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl transition hover:bg-white/25 lg:hidden"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Mobile navigation ---------- */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="gx-mobile-nav"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="max-h-[calc(100vh-64px)] overflow-y-auto border-b border-slate-200 bg-white/97 backdrop-blur-2xl lg:hidden dark:border-white/[0.06] dark:bg-[#070b22]/97"
          >
            <div className="space-y-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => {
                const active = isActive(link);
                const rowClass = `flex-1 rounded-xl px-3 py-3 text-sm font-bold tracking-[0.03em] ${
                  active
                    ? "bg-gradient-to-r from-blue-600/10 via-violet-600/10 to-cyan-500/10 text-blue-700 dark:text-white"
                    : "text-slate-700 dark:text-slate-200"
                }`;

                if (link.children) {
                  return (
                    <div key={link.label}>
                      <div className="flex items-center gap-1">
                        <Link href={link.href} className={rowClass}>
                          {link.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((open) => !open)}
                          aria-label="Toggle services"
                          aria-expanded={mobileServicesOpen}
                          className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.05]"
                        >
                          <ChevronDown
                            size={17}
                            className={`transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="my-1 space-y-0.5 rounded-2xl border border-slate-100 bg-slate-50/80 p-2 dark:border-white/[0.06] dark:bg-white/[0.03]">
                              {serviceLinks.map((child) => {
                                const Icon = child.icon;
                                return (
                                  <Link
                                    key={child.label}
                                    href={child.href}
                                    className={`flex items-center gap-3 rounded-xl px-2.5 py-2 text-[13px] ${
                                      isChildActive(pathname, child.href)
                                        ? "bg-white text-violet-700 shadow-sm dark:bg-white/[0.06] dark:text-violet-200"
                                        : "text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-white/[0.05]"
                                    }`}
                                  >
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 text-white">
                                      <Icon size={13} />
                                    </span>
                                    {child.label}
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link key={link.label} href={link.href} className={`block ${rowClass}`}>
                    {link.label}
                  </Link>
                );
              })}

              {/* Original utility links, available on small screens too */}
              <div className="mt-3 grid gap-2 border-t border-slate-100 pt-4 text-[13px] text-slate-600 md:hidden dark:border-white/[0.06] dark:text-slate-400">
                <Link href="/candidate-screening" className="px-3 py-1.5 hover:text-violet-600">
                  Candidate Screening
                </Link>
                <Link href="/careers" className="px-3 py-1.5 hover:text-violet-600">
                  Apply Current Openings
                </Link>
                <a href="mailto:info@geecontechnology.com" className="flex items-center gap-2 px-3 py-1.5 hover:text-violet-600">
                  <Mail size={14} /> info@geecontechnology.com
                </a>
                <a href="tel:8655263606" className="flex items-center gap-2 px-3 py-1.5 hover:text-violet-600">
                  <Phone size={14} /> 8655263606
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
