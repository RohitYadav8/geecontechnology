"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BarChart3,
  Bot,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Fingerprint,
  KeyRound,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Workflow,
} from "lucide-react";

import { heroSlides } from "../../lib/home-data";

const SLIDE_DURATION = 6000;

/* New visuals per original slide (text comes from lib/home-data). */
const slideVisuals = {
  1: {
    image: "/images/hero/data-analytics.svg",
    alt: "Laptop showing a data analytics dashboard",
    tiles: [RefreshCw, Bot, BarChart3],
  },
  2: {
    image: "/images/hero/asset-security.svg",
    alt: "Shield and lock protecting connected digital assets",
    tiles: [KeyRound, Fingerprint, ShieldCheck],
  },
  3: {
    image: "/images/hero/business-innovation.svg",
    alt: "Automated workflow feeding a rising growth chart",
    tiles: [Workflow, Cpu, Rocket],
  },
};

/* Tile placement around the illustration (top-left, mid-left, bottom-right) */
const tilePositions = [
  "left-[16%] top-[4%] h-16 w-16 sm:h-20 sm:w-20",
  "left-[2%] top-[46%] h-14 w-14 sm:h-16 sm:w-16",
  "right-[2%] bottom-[18%] h-14 w-14 sm:h-[72px] sm:w-[72px]",
];

/** Highlight roughly the last 40% of the title words (min 1) — same rule as before. */
function splitTitle(title) {
  const words = title.split(" ");
  const start = words.length - Math.max(1, Math.floor(words.length * 0.4));
  return [words.slice(0, start).join(" "), words.slice(start).join(" ")];
}

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const count = heroSlides.length;
  const next = useCallback(() => setCurrent((i) => (i + 1) % count), [count]);
  const previous = useCallback(() => setCurrent((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    if (count <= 1 || paused) return;
    const timer = window.setInterval(next, SLIDE_DURATION);
    return () => window.clearInterval(timer);
  }, [current, next, paused, count]);

  if (!count) return null;

  const slide = heroSlides[current];
  const visual = slideVisuals[slide.id] ?? slideVisuals[1];
  const [lead, highlight] = splitTitle(slide.title);

  const float = (i) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -12, 0], rotate: [0, i % 2 ? 3 : -3, 0] },
          transition: { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 },
        };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="gx-hero-bg relative isolate overflow-hidden text-white"
    >
      {/* fine grid + glow accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 60% 40%, #000 30%, transparent 75%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[120%] -translate-x-1/2 rounded-[100%] bg-cyan-400/20 blur-3xl" />

      {/* animated workflow line (decorative) */}
      <svg aria-hidden className="pointer-events-none absolute inset-x-0 bottom-10 h-24 w-full opacity-40" viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path className="gx-flow-line" d="M0 70 C200 20 400 100 600 60 S1000 10 1200 50" fill="none" stroke="#a5b4fc" strokeWidth="1.5" />
        <path className="gx-flow-line" d="M0 90 C250 50 450 110 650 80 S1000 40 1200 75" fill="none" stroke="#67e8f9" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto grid min-h-[520px] max-w-7xl items-center gap-6 px-14 pb-16 pt-12 sm:px-20 lg:min-h-[560px] lg:grid-cols-[1.05fr_1fr] lg:gap-4 lg:py-14">
        {/* ---------- Text ---------- */}
        <div className="relative z-10 text-center lg:text-left" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <h1 className="mx-auto max-w-xl text-[38px] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:mx-0 lg:text-[56px]">
                {lead && <span>{lead} </span>}
                <span className="relative inline-block">
                  <span className="gx-grad-text-hero">{highlight}</span>
                  <svg aria-hidden className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 200 12" preserveAspectRatio="none">
                    <motion.path
                      d="M2 9 C60 2 140 2 198 7"
                      fill="none"
                      stroke="url(#gx-underline)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 0.35 }}
                    />
                    <defs>
                      <linearGradient id="gx-underline" x1="0" x2="1">
                        <stop offset="0" stopColor="#22d3ee" />
                        <stop offset="1" stopColor="#c084fc" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-[480px] text-base leading-7 text-indigo-100/90 sm:text-[17px] sm:leading-8 lg:mx-0">
                {slide.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ---------- Illustration ---------- */}
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 0.94, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.96, x: -20 }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="absolute inset-0"
            >
              <motion.div className="absolute inset-0" {...float(0)}>
                <Image
                  src={visual.image}
                  alt={visual.alt}
                  fill
                  priority={current === 0}
                  sizes="(max-width: 1024px) 90vw, 560px"
                  className="object-contain drop-shadow-[0_30px_50px_rgba(15,10,60,0.55)]"
                />
              </motion.div>

              {visual.tiles.map((Icon, i) => (
                <motion.div
                  key={i}
                  className={`absolute ${tilePositions[i]} flex items-center justify-center rounded-2xl border border-white/30 bg-gradient-to-br from-white/25 to-white/5 shadow-[0_18px_40px_-12px_rgba(76,29,149,0.7)] backdrop-blur-md`}
                  {...float(i + 1)}
                >
                  <span className="flex h-[62%] w-[62%] items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-400">
                    <Icon className="h-1/2 w-1/2 text-white" strokeWidth={2.2} />
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ---------- Slider controls ---------- */}
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={previous}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-xl transition hover:scale-105 hover:bg-white/20 sm:left-5"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-xl transition hover:scale-105 hover:bg-white/20 sm:right-5"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {heroSlides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === current}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? "w-7 bg-gradient-to-r from-cyan-300 to-violet-300" : "w-2 bg-white/45 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
