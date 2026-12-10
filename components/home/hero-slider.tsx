"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import Image from "next/image";

import {
  AnimatePresence,
  motion,
} from "motion/react";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { heroSlides } from "../../lib/home-data";
import { AnimatedHeading } from "../animated-heading";
import { FloatingBlob } from "../floating-blob";

const SLIDE_DURATION = 6000;

/** Highlight roughly the last 40% of the title words (min 1). */
function highlightStart(title: string) {
  const count = title.split(" ").length;

  return count - Math.max(1, Math.floor(count * 0.4));
}

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const next = useCallback(() => {
    setCurrent((prev) =>
      (prev + 1) % heroSlides.length
    );
  }, []);

  const previous = useCallback(() => {
    setCurrent((prev) =>
      (prev - 1 + heroSlides.length) %
        heroSlides.length
    );
  }, []);

  useEffect(() => {
    if (heroSlides.length <= 1) {
      return;
    }

    const timer = window.setInterval(next, SLIDE_DURATION);

    return () => {
      window.clearInterval(timer);
    };
  }, [current, next]);

  if (!heroSlides.length) {
    return null;
  }

  const slide = heroSlides[current];

  return (
    <section className="brand-grad relative flex min-h-[500px] flex-col overflow-hidden pb-36 text-white sm:min-h-[580px] sm:pb-40 lg:min-h-[660px] lg:pb-44">
      {/* Slide image, blended into the gradient */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src={slide.image}
            alt=""
            fill
            priority={current === 0}
            quality={90}
            sizes="100vw"
            className="object-cover object-center opacity-45 mix-blend-overlay lg:object-[80%_center] lg:opacity-100 xl:object-[70%_center] lg:mix-blend-normal"
          />
        </motion.div>
      </AnimatePresence>

      {/* Desktop: the brand gradient sits behind the text on the left
          and fades out to the right so the image stays visible there */}
      <div
        aria-hidden
        className="brand-grad pointer-events-none absolute inset-0 hidden lg:block lg:[mask-image:linear-gradient(90deg,#000_0%,#000_48%,rgba(0,0,0,.8)_58%,rgba(0,0,0,.25)_72%,transparent_84%)] xl:[mask-image:linear-gradient(90deg,#000_0%,#000_36%,rgba(0,0,0,.75)_47%,rgba(0,0,0,.2)_62%,transparent_76%)]"
      />

      {/* Soft glow blobs */}
      <div className="pointer-events-none absolute inset-0">
        <FloatingBlob
          className="-left-40 top-56 h-[500px] w-[500px]"
          color="bg-cyan-300/40"
          duration={16}
        />

        <FloatingBlob
          className="-right-28 -top-24 h-[420px] w-[420px]"
          color="bg-violet-300/40"
          duration={14}
        />
      </div>

      {/* Fine grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-16 pt-10 text-center sm:px-20 lg:pt-12 lg:text-left">
        {/* Heading + description (per slide) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{
              duration: 0.55,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
          >
            <AnimatedHeading
              text={slide.title}
              delay={0.05}
              highlightFrom={highlightStart(slide.title)}
              highlightClassName="brand-text-light"
              className="mx-auto max-w-5xl text-[42px] font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:mx-0 lg:max-w-[600px] lg:text-[64px] xl:max-w-[660px] xl:text-[72px]"
            />

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-indigo-50/90 sm:text-lg lg:mx-0 lg:max-w-[540px]">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Previous / next arrows at the sides */}
      {heroSlides.length > 1 && (
        <>
          <button
            type="button"
            onClick={previous}
            aria-label="Previous slide"
            className="absolute left-3 top-[calc(50%-4.5rem)] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/25 bg-white/10 backdrop-blur-xl transition hover:bg-white/20 sm:left-5 sm:top-[calc(50%-5rem)] lg:top-[calc(50%-5.5rem)]"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-[calc(50%-4.5rem)] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/25 bg-white/10 backdrop-blur-xl transition hover:bg-white/20 sm:right-5 sm:top-[calc(50%-5rem)] lg:top-[calc(50%-5.5rem)]"
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}
    </section>
  );
}
