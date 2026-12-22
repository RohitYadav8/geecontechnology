"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import styles from "./products.module.css";

const EASE = [0.21, 0.47, 0.32, 0.98];

/* A real mouse: hover flips the card. Anything else (touch, pen): tap flips it. */
const HOVER_QUERY = "(hover: hover) and (pointer: fine)";
/* Cursor tilt and spotlight: mouse only, and not when reduced motion is preferred */
const TILT_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function useMedia(query) {
  return useSyncExternalStore(
    (callback) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", callback);
      return () => media.removeEventListener("change", callback);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

/* Centres the short last row: 3 columns on desktop (6-track grid, cards span 2)
   and 2 columns on tablet (4-track grid, cards span 2). */
function placement(index, total) {
  const classes = [];
  if (total % 3 === 2 && index === total - 2) classes.push("lg:col-start-2");
  if (total % 3 === 1 && index === total - 1) classes.push("lg:col-start-3");
  if (total % 2 === 1 && index === total - 1) {
    classes.push("sm:col-start-2");
    if (!classes.some((c) => c.startsWith("lg:"))) classes.push("lg:col-start-auto");
  }
  return classes.join(" ");
}

function ReadMore({ product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      aria-label={`Read More about ${product.name}`}
      className="gx-cta-glow group/link relative m-3 inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-[16px] bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-5 text-[14px] font-bold text-white shadow-md shadow-violet-500/25 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/40 hover:brightness-110 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      Read More
      <ArrowRight size={15} className="transition-transform duration-300 group-hover/link:translate-x-1 motion-reduce:transition-none" />
    </Link>
  );
}

function ProductCard({ product, record, index, total, hoverFlip, tiltEnabled }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false);
  const tiltRef = useRef(null);
  const frameRef = useRef(0);
  const hoverTimer = useRef(0);
  const flippingRef = useRef(false);

  const flipped = hoverFlip ? hovered || focused : tapped || focused;
  const active = flipped || hovered;

  /* Suspend the tilt while the card turns over, then let it follow the cursor again */
  useEffect(() => {
    const card = tiltRef.current;
    flippingRef.current = true;
    cancelAnimationFrame(frameRef.current);
    card.classList.remove(styles.tracking);
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    const timer = setTimeout(() => {
      flippingRef.current = false;
    }, 760);
    return () => clearTimeout(timer);
  }, [flipped]);

  useEffect(() => () => {
    clearTimeout(hoverTimer.current);
    cancelAnimationFrame(frameRef.current);
  }, []);

  function handlePointerEnter(event) {
    if (event.pointerType !== "mouse" || !hoverFlip) return;
    clearTimeout(hoverTimer.current);
    /* a short pause, so sweeping the cursor across the grid does not flip every card */
    hoverTimer.current = setTimeout(() => setHovered(true), 120);
  }

  function handlePointerLeave(event) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    setHovered(false);
    const card = tiltRef.current;
    cancelAnimationFrame(frameRef.current);
    card.classList.remove(styles.tracking);
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  }

  function handlePointerMove(event) {
    if (event.pointerType !== "mouse" || !tiltEnabled) return;
    const card = tiltRef.current;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      /* the spotlight is mirrored on the back face, which is turned around */
      card.style.setProperty("--mx", `${((flipped ? 1 - x : x) * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      if (flippingRef.current) return;
      card.classList.add(styles.tracking);
      card.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
    });
  }

  function handleClick(event) {
    /* links keep working and never flip the card */
    if (event.target.closest("a") || hoverFlip) return;
    setTapped((value) => !value);
  }

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget) return;
    /* Enter / Space turn the card over and back; Escape returns to the front */
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setTapped(false);
      setFocused((value) => !value);
    }
    if (event.key === "Escape") {
      setTapped(false);
      setFocused(false);
    }
  }

  function handleFocus(event) {
    /* keyboard focus on the card or its Read More link shows the back */
    if (event.target.matches(":focus-visible")) setFocused(true);
  }

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setFocused(false);
      setTapped(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.09, ease: EASE }}
      className={`h-[400px] sm:col-span-2 lg:h-[430px] xl:h-[380px] ${placement(index, total)}`}
    >
      <div
        ref={tiltRef}
        tabIndex={0}
        role="group"
        aria-label={product.name}
        data-active={active}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`${styles.tilt} ${hoverFlip ? "" : "cursor-pointer"}`}
      >
        <div className={styles.scene}>
          <div className={`${styles.flipper} ${flipped ? styles.flipped : ""}`}>
            {/* ---------- Front: banner, logo, name, subtitle, taglines ---------- */}
            <div className={`${styles.face} ${styles.front} flex flex-col p-3`}>
              <span aria-hidden className={styles.spotlight} />
              <div className="relative aspect-[91/20] shrink-0 overflow-hidden rounded-[16px] bg-slate-100 dark:bg-[#0b1330]">
                {record?.bannerImage ? (
                  <Image
                    src={record.bannerImage}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className={`${styles.banner} object-cover object-center`}
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500" />
                )}
              </div>

              {record?.logoImage ? (
                <div className="relative z-10 mx-auto -mt-[38px] shrink-0">
                  <div
                    className={`${styles.logoFloat} flex h-[76px] w-[76px] items-center justify-center overflow-hidden rounded-full border-[3px] border-violet-500 bg-white p-2.5 shadow-[0_12px_28px_-10px_rgba(91,33,182,0.55)] dark:border-violet-400 dark:shadow-[0_0_24px_-6px_rgba(129,140,248,0.7)]`}
                    style={{ animationDelay: `${-index * 0.6}s` }}
                  >
                    <Image src={record.logoImage} alt={`${product.name} logo`} width={76} height={76} className="h-full w-full object-contain" />
                  </div>
                </div>
              ) : (
                <div className="h-4" />
              )}

              <div className="relative z-10 flex flex-1 flex-col justify-center px-3 pb-4 pt-3 text-center sm:px-4">
                <h2 className="text-[20px] font-extrabold leading-tight tracking-[-0.02em] text-slate-900 dark:text-white">{product.name}</h2>
                <p className="mt-1.5 text-[13px] font-semibold tracking-[0.01em] text-violet-600 dark:text-cyan-300">{product.subtitle}</p>
                <span aria-hidden className="mx-auto mt-3 block h-[3px] w-10 rounded-full bg-gradient-to-r from-blue-600 via-violet-500 to-cyan-400" />
                <div className="mt-3 space-y-1.5">
                  {product.taglines.map((tagline) => (
                    <p key={tagline} className="text-[13.5px] leading-[1.65] text-slate-600 dark:text-indigo-100/80">
                      {tagline}
                    </p>
                  ))}
                </div>
              </div>

              <span aria-hidden className={styles.ring} />
              <span aria-hidden className={styles.shine} />
            </div>

            {/* ---------- Back: tour heading, feature heading, description, Read More ---------- */}
            <div className={`${styles.face} ${styles.back} flex flex-col text-center`}>
              <span aria-hidden className={styles.spotlight} />
              <div className="relative z-10 flex flex-1 flex-col justify-center px-6 pb-2 pt-6">
                <p className="gx-grad-text text-[11.5px] font-extrabold tracking-[0.12em]">{product.tour}</p>
                <span aria-hidden className="mx-auto mt-3 block h-px w-full bg-gradient-to-r from-transparent via-violet-400/50 to-transparent dark:via-cyan-300/40" />
                <h3 className="mt-4 text-[18px] font-extrabold leading-tight tracking-[-0.01em] text-slate-900 dark:text-white">{product.feature}</h3>
                <p className="mt-3 text-[13.5px] leading-[1.7] text-slate-600 dark:text-indigo-100/85">{product.description}</p>
                {record?.logoImage && (
                  <div className="mx-auto mt-5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-violet-200 bg-white p-1.5 shadow-sm dark:border-white/20">
                    <Image src={record.logoImage} alt="" width={40} height={40} className="h-full w-full object-contain" />
                  </div>
                )}
              </div>
              <div className="relative z-10 flex flex-col">
                <ReadMore product={product} />
              </div>
              <span aria-hidden className={styles.ring} />
              <span aria-hidden className={styles.shine} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProductShowcase({ products }) {
  const hoverFlip = useMedia(HOVER_QUERY);
  const tiltEnabled = useMedia(TILT_QUERY);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-4 lg:grid-cols-6 lg:gap-7">
      {products.map(({ product, record }, index) => (
        <ProductCard
          key={product.slug}
          product={product}
          record={record}
          index={index}
          total={products.length}
          hoverFlip={hoverFlip}
          tiltEnabled={tiltEnabled}
        />
      ))}
    </div>
  );
}
