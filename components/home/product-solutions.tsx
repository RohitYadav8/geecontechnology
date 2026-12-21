"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Check,
  GraduationCap,
  Globe,
  LayoutGrid,
  Loader2,
  Palette,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";

type ProductSolution = {
  id: string;
  name: string;
  slug: string;
  projectTag: string | null;
  cardBackTitle: string | null;
  excerpt: string | null;
  logoImage: string | null;
  bannerImage: string | null;
  order: number;
};

type ProductVisual = {
  icon: LucideIcon;
  image: string;
  alt: string;
};

/* New illustration + icon per product slug (all text comes from the API). */
const productVisuals: Record<string, ProductVisual> = {
  "mobile-solution": {
    icon: Smartphone,
    image: "/images/products/mobile-solution.svg",
    alt: "Smartphone with app modules connected to a tablet and smartwatch",
  },
  "erp-solutions": {
    icon: LayoutGrid,
    image: "/images/products/erp-solutions.svg",
    alt: "ERP hub connecting finance, inventory, HR and analytics modules",
  },
  "corporate-branding": {
    icon: Palette,
    image: "/images/products/corporate-branding.svg",
    alt: "Brand identity kit with logo badge, colour swatches and design pen",
  },
  "corporate-training": {
    icon: GraduationCap,
    image: "/images/products/corporate-training.svg",
    alt: "Training presentation board with growth chart and learners",
  },
  "internet-technology": {
    icon: Globe,
    image: "/images/products/internet-technology.svg",
    alt: "Globe wrapped in a connected internet network",
  },
  "web-hosting": {
    icon: Server,
    image: "/images/products/web-hosting.svg",
    alt: "Server stack with cloud uplink and security shield",
  },
};

function getVisual(solution: ProductSolution): ProductVisual | null {
  const visual = productVisuals[solution.slug];
  if (visual) return visual;
  // Unknown (newly added) product: fall back to its own banner image
  return solution.bannerImage
    ? { icon: Sparkles, image: solution.bannerImage, alt: solution.name }
    : null;
}

function normalise(text: string) {
  return text.toLowerCase().replace(/[^a-z]/g, "").replace(/s$/, "");
}

/** The tag, only when it says something the name does not already say */
function distinctTag(solution: ProductSolution) {
  if (!solution.projectTag) return null;

  const tag = normalise(solution.projectTag);
  const name = normalise(solution.name);

  return tag.includes(name) || name.includes(tag) ? null : solution.projectTag;
}

const pad = (n: number) => String(n).padStart(2, "0");

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

/* =========================================================
   SECTION SHELL (gradient background + waves)
========================================================= */

function SectionShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="gx-products-bg relative overflow-hidden py-20 text-white sm:py-24">
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
      >
        <path d="M0 120 C320 40 700 170 1040 90 S1360 40 1440 70" fill="none" stroke="#a5f3fc" strokeOpacity="0.35" strokeWidth="1.5" />
        <path d="M0 160 C360 90 720 200 1080 130 S1380 90 1440 110" fill="none" stroke="#c4b5fd" strokeOpacity="0.25" strokeWidth="1" />
        <path className="gx-flow-line" d="M0 700 C300 640 640 740 980 680 S1340 630 1440 660" fill="none" stroke="#a5f3fc" strokeOpacity="0.3" strokeWidth="1.2" />
      </svg>
      <span aria-hidden className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-cyan-300/25 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-violet-400/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">{children}</div>
    </section>
  );
}

/* =========================================================
   PRODUCT SOLUTIONS
========================================================= */

export function ProductSolutions() {
  const [solutions, setSolutions] = useState<ProductSolution[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProductSolutions() {
      try {
        const response = await fetch("/api/product-solutions", { cache: "no-store" });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.error || "Failed to fetch product solutions");
        }

        setSolutions(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Product solutions fetch error:", err);
        setError(err instanceof Error ? err.message : "Failed to load product solutions");
      } finally {
        setLoading(false);
      }
    }

    fetchProductSolutions();
  }, []);

  if (loading) {
    return (
      <SectionShell>
        <div className="flex justify-center py-16 text-center">
          <div>
            <Loader2 className="mx-auto h-7 w-7 animate-spin text-cyan-200" />
            <p className="mt-3 text-sm text-white/80">Loading product solutions...</p>
          </div>
        </div>
      </SectionShell>
    );
  }

  if (error) {
    return (
      <SectionShell>
        <div className="rounded-2xl border border-red-200/60 bg-red-500/15 p-5 text-sm text-red-50">{error}</div>
      </SectionShell>
    );
  }

  if (!solutions.length) return null;

  // Stays valid if the list ever shrinks
  const current = Math.min(activeIndex, solutions.length - 1);
  const active = solutions[current];
  const visual = getVisual(active);
  const ActiveIcon = visual?.icon ?? Sparkles;

  return (
    <SectionShell>
      {/* ---------- Heading row ---------- */}
      <div className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,0.9fr)] lg:items-center lg:gap-10">
        <div>
          <div className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-cyan-100">Products & Solutions</div>
          <h2 className="mt-4 max-w-2xl text-[34px] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-[42px] lg:text-[50px]">
            Technology built for{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-cyan-300 to-sky-400 bg-clip-text text-transparent">
              growing businesses
            </span>
          </h2>
        </div>
        <span aria-hidden className="hidden h-24 w-px bg-gradient-to-b from-transparent via-white/45 to-transparent lg:block" />
        <p className="max-w-lg text-[15px] leading-8 text-white/85">
          Practical digital solutions designed to simplify operations, improve performance and help your business
          scale with confidence.
        </p>
      </div>

      {/* ---------- Showcase ---------- */}
      <div className="rounded-[32px] border border-white/30 bg-white/10 p-2 shadow-[0_40px_90px_-40px_rgba(15,10,80,0.8)] backdrop-blur-xl sm:p-3">
        <div className="grid gap-6 rounded-[26px] bg-gradient-to-br from-white via-white to-indigo-50 p-4 text-slate-900 transition-colors sm:p-6 md:grid-cols-2 lg:grid-cols-[30fr_35fr_35fr] lg:gap-8 lg:p-7 dark:from-[#0b1236] dark:via-[#0a1030] dark:to-[#140f3e] dark:text-white">
          {/* Sidebar */}
          <div className="min-w-0 md:row-span-2 lg:row-span-1">
            <p className="px-1 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
              Explore Solutions
            </p>

            <div
              className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 md:mx-0 md:flex-col md:overflow-visible md:px-0 md:pb-0"
              aria-label="Product solutions"
            >
              {solutions.map((solution, index) => {
                const isActive = index === current;
                const Icon = getVisual(solution)?.icon ?? Sparkles;
                const tag = distinctTag(solution);

                return (
                  <button
                    key={solution.id}
                    type="button"
                    onClick={(event) => {
                      setActiveIndex(index);
                      // Keep the chosen item visible in the mobile horizontal strip
                      event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
                    }}
                    aria-pressed={isActive}
                    className={`group relative flex min-w-[230px] shrink-0 snap-start items-center gap-3 rounded-2xl px-3.5 py-3 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 md:min-w-0 ${
                      isActive
                        ? "text-white"
                        : "bg-indigo-50/80 text-slate-700 hover:bg-indigo-100/80 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gx-product-active"
                        className="absolute inset-0 -z-0 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] shadow-[0_14px_30px_-12px_rgba(91,33,182,0.7)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}

                    <span
                      className={`relative font-mono text-[11px] font-bold ${
                        isActive ? "text-white/80" : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {pad(index + 1)}
                    </span>

                    <span
                      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-white text-indigo-600 shadow-sm dark:bg-white/[0.06] dark:text-indigo-300"
                      }`}
                    >
                      <Icon size={17} strokeWidth={2} />
                    </span>

                    <span className="relative min-w-0 flex-1">
                      <span className="block truncate text-[14px] font-bold">{solution.name}</span>
                      {tag && (
                        <span
                          className={`mt-0.5 block truncate text-[11.5px] ${
                            isActive ? "text-white/80" : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {tag}
                        </span>
                      )}
                    </span>

                    <span
                      className={`relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-violet-600 transition-all duration-300 ${
                        isActive ? "scale-100 opacity-100" : "scale-50 opacity-0"
                      }`}
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -18, scale: 0.98 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="relative aspect-[16/11] overflow-hidden rounded-[22px] bg-[#0b1446] shadow-[0_24px_50px_-24px_rgba(30,27,107,0.7)] ring-1 ring-indigo-200/60 dark:ring-white/10"
              >
                {visual ? (
                  <motion.div
                    className="absolute inset-0"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Image
                      src={visual.image}
                      alt={visual.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 35vw"
                      className="scale-[1.04] object-cover"
                    />
                  </motion.div>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-white/60">{active.name}</div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Information */}
          <div className="min-w-0 md:col-start-2 lg:col-start-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="flex h-full flex-col justify-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#06B6D4] text-white shadow-lg shadow-violet-500/30">
                  <ActiveIcon size={22} strokeWidth={2} />
                </span>

                <p className="mt-5 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text text-[11px] font-extrabold uppercase tracking-[0.2em] text-transparent dark:from-sky-300 dark:to-violet-300">
                  Product Solution
                </p>

                <h3 className="mt-2 text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-slate-950 sm:text-[30px] dark:text-white">
                  {active.name}
                </h3>
                <span aria-hidden className="mt-3 block h-[3px] w-12 rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4]" />

                {active.excerpt && (
                  <p className="mt-4 text-[14.5px] leading-7 text-slate-600 dark:text-slate-400">{active.excerpt}</p>
                )}

                <Link
                  href={`/${active.slug}`}
                  className="group mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] bg-[length:160%_100%] bg-left px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/30 transition-all duration-500 hover:-translate-y-0.5 hover:bg-right hover:shadow-xl hover:shadow-violet-500/40"
                >
                  {active.cardBackTitle || `Explore ${active.name}`}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>

                {/* Progress */}
                <div className="mt-8 flex items-center gap-3" aria-label={`Product ${current + 1} of ${solutions.length}`}>
                  <span className="font-mono text-[12px] font-bold text-indigo-600 dark:text-indigo-300">
                    {pad(current + 1)}
                  </span>
                  <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <motion.div
                      initial={false}
                      animate={{ width: `${((current + 1) / solutions.length) * 100}%` }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4]"
                    />
                  </div>
                  <span className="font-mono text-[12px] text-slate-400">{pad(solutions.length)}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
