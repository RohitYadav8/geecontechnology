"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

import { Reveal } from "./reveal";

const AUTO_SLIDE_DURATION = 6000;

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** 2 cards per view on large screens, 1 below. */
function usePerPage() {
  const [perPage, setPerPage] = useState(1);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPerPage(mq.matches ? 2 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return perPage;
}

function TestimonialCard({ testimonial }) {
  return (
    <article className="gx-grad-border relative flex h-full flex-col overflow-hidden rounded-[24px] bg-gradient-to-br from-white via-white to-indigo-50/80 p-7 shadow-[0_30px_70px_-45px_rgba(30,41,99,0.5)] sm:p-8 dark:from-[#0f1540] dark:via-[#0c1236] dark:to-[#1a1150] dark:shadow-[0_30px_70px_-45px_rgba(0,0,0,0.9)]">
      <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/10 blur-2xl" />
      <div className="flex items-start gap-5">
        <Quote aria-hidden size={40} className="shrink-0 fill-violet-500 text-violet-500 dark:fill-violet-400 dark:text-violet-400" strokeWidth={0} />
        <div className="flex flex-1 flex-col">
          <div className="flex gap-0.5 text-amber-400" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <p className="mt-3 text-[15px] leading-7 text-slate-600 dark:text-slate-300">{testimonial.quote}</p>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-3 pl-[60px]">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 text-sm font-bold text-white shadow-lg shadow-violet-500/25 ring-2 ring-white dark:ring-white/10">
          {getInitials(testimonial.name)}
        </span>
        <p className="text-sm font-bold text-slate-900 dark:text-white">&ndash; {testimonial.name}</p>
      </div>
    </article>
  );
}

export function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rawPage, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const perPage = usePerPage();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/testimonials")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch testimonials");
        return res.json();
      })
      .then((data) => !cancelled && setTestimonials(Array.isArray(data) ? data : []))
      .catch((error) => console.error("Testimonials fetch error:", error))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  const pageCount = Math.max(1, Math.ceil(testimonials.length / perPage));
  const page = rawPage % pageCount; // stays valid when perPage changes

  const goTo = useCallback(
    (target) => {
      setDirection(target > page ? 1 : -1);
      setPage((target + pageCount) % pageCount);
    },
    [page, pageCount]
  );

  useEffect(() => {
    if (paused || pageCount <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setPage((p) => (p + 1) % pageCount);
    }, AUTO_SLIDE_DURATION);
    return () => window.clearInterval(timer);
  }, [paused, pageCount]);

  if (loading || !testimonials.length) return null;

  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="relative pb-16 pt-2 sm:pb-20" aria-label="Client testimonials">
      <div
        className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <Reveal>
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={`${page}-${perPage}`}
                custom={direction}
                variants={{
                  enter: (d) => ({ opacity: 0, x: d * 40 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d) => ({ opacity: 0, x: d * -40 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="grid gap-6 lg:grid-cols-2"
              >
                {visible.map((t) => (
                  <TestimonialCard key={t.id} testimonial={t} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {pageCount > 1 && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goTo(page - 1)}
              aria-label="Previous testimonials"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-violet-300 hover:text-violet-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: pageCount }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonials page ${i + 1}`}
                  aria-current={i === page}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === page ? "w-8 bg-gradient-to-r from-blue-600 via-violet-500 to-cyan-400" : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => goTo(page + 1)}
              aria-label="Next testimonials"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-violet-300 hover:text-violet-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
