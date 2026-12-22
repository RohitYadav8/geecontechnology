"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Pause, Play } from "lucide-react";

import { clients } from "../../lib/home-data";
import premium from "../premium/premium.module.css";
import { SideWaves } from "../premium/side-waves";
import styles from "./client-logos.module.css";

const EASE = [0.21, 0.47, 0.32, 0.98];

/* Cursor effects only for a real mouse, never on touch or with reduced motion */
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/* Each row is drawn twice so the loop never shows a gap; the second copy is hidden from assistive tech. */
const COPIES = 2;

const REVEAL = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: (delay) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, delay, ease: EASE } }),
};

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

/* Keep the offset inside (-width, 0] so the two copies always cover the view */
function wrap(x, width) {
  if (!width) return x;
  const value = x % width;
  return value > 0 ? value - width : value;
}

function place(track, x) {
  track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
}

function LogoCard({ client, clone, interactive }) {
  const cardRef = useRef(null);
  const frameRef = useRef(0);

  function handleMove(event) {
    if (!interactive || event.pointerType !== "mouse") return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      card.style.setProperty("--rx", `${((0.5 - y) * 10).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((x - 0.5) * 12).toFixed(2)}deg`);
    });
  }

  function handleEnter(event) {
    if (!interactive || event.pointerType !== "mouse") return;
    cardRef.current.classList.add(styles.tracking);
  }

  function handleLeave() {
    const card = cardRef.current;
    cancelAnimationFrame(frameRef.current);
    card.classList.remove(styles.tracking);
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  }

  return (
    <div
      ref={cardRef}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`${styles.card} h-[78px] sm:h-[90px] lg:h-[100px]`}
    >
      <span aria-hidden className={styles.spotlight} />
      <span className={styles.logo}>
        <Image
          src={client.logo}
          alt={clone ? "" : client.name}
          fill
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
          className="object-contain"
        />
      </span>
      <span aria-hidden className={styles.ring} />
      <span aria-hidden className={styles.shine} />
    </div>
  );
}

/**
 * One endless row. Moves with requestAnimationFrame (transform only), eases to a stop
 * on hover or pause and back up afterwards, and can be swiped on touch screens.
 */
function MarqueeRow({ items, direction, loopSeconds, running, interactive, rowIndex }) {
  const trackRef = useRef(null);
  const runningRef = useRef(running);
  const kickRef = useRef(() => {});
  const state = useRef({ x: 0, width: 0, factor: 0, hovered: false, dragging: false, lastX: 0, raf: 0, last: 0 });

  /* Measure one copy of the row (also after resizes) */
  useEffect(() => {
    const track = trackRef.current;
    const observer = new ResizeObserver(() => {
      const st = state.current;
      const width = track.scrollWidth / COPIES;
      if (st.width) st.x = wrap(st.x * (width / st.width), width);
      st.width = width;
      place(track, st.x);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  /* Animation loop: runs only while moving or easing, so a paused row costs nothing */
  useEffect(() => {
    const track = trackRef.current;
    const st = state.current;
    const sign = direction === "left" ? -1 : 1;

    function tick(now) {
      const dt = st.last ? Math.min((now - st.last) / 1000, 0.05) : 0;
      st.last = now;
      const target = runningRef.current && !st.hovered && !st.dragging ? 1 : 0;
      st.factor += (target - st.factor) * Math.min(1, dt * 4);
      if (Math.abs(target - st.factor) < 0.002) st.factor = target;

      if (st.width && st.factor > 0) {
        st.x = wrap(st.x + sign * (st.width / loopSeconds) * st.factor * dt, st.width);
        place(track, st.x);
      }

      if (st.factor === 0 && target === 0) {
        st.raf = 0;
        st.last = 0;
        return;
      }
      st.raf = requestAnimationFrame(tick);
    }

    kickRef.current = () => {
      if (!st.raf) st.raf = requestAnimationFrame(tick);
    };
    kickRef.current();

    return () => {
      cancelAnimationFrame(st.raf);
      st.raf = 0;
      st.last = 0;
    };
  }, [direction, loopSeconds]);

  useEffect(() => {
    runningRef.current = running;
    kickRef.current();
  }, [running]);

  function handlePointerEnter(event) {
    if (event.pointerType !== "mouse") return;
    state.current.hovered = true;
    kickRef.current();
  }

  function handlePointerLeave(event) {
    if (event.pointerType !== "mouse") return;
    state.current.hovered = false;
    kickRef.current();
  }

  /* Touch / pen: swipe sideways to move the row; vertical page scrolling stays native */
  function handlePointerDown(event) {
    if (event.pointerType === "mouse") return;
    state.current.dragging = true;
    state.current.factor = 0;
    state.current.lastX = event.clientX;
    kickRef.current();
  }

  function handlePointerMove(event) {
    const st = state.current;
    if (!st.dragging) return;
    st.x = wrap(st.x + (event.clientX - st.lastX), st.width);
    st.lastX = event.clientX;
    place(trackRef.current, st.x);
  }

  function handlePointerEnd() {
    if (!state.current.dragging) return;
    state.current.dragging = false;
    kickRef.current();
  }

  return (
    <div
      className={styles.viewport}
      data-row={rowIndex}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      <div ref={trackRef} className={styles.track}>
        {Array.from({ length: COPIES }, (_, copy) =>
          items.map((client, index) => (
            <motion.div
              key={`${copy}-${client.id}`}
              className={styles.item}
              variants={REVEAL}
              custom={index * 0.07 + rowIndex * 0.12}
              aria-hidden={copy > 0 || undefined}
            >
              <LogoCard client={client} clone={copy > 0} interactive={interactive} />
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

/** Original client logos in two endless rows (right-to-left, then left-to-right). */
export function ClientLogos() {
  const sectionRef = useRef(null);
  const reducedMotion = useMedia(REDUCED_MOTION_QUERY);
  const interactive = useMedia(FINE_POINTER_QUERY);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);

  /* Stop the rows while the section is off screen */
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "120px 0px" });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const running = playing && inView && !reducedMotion;
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden pb-16 pt-6 sm:pb-20 sm:pt-8" aria-label="Our clients">
      <span aria-hidden className={styles.glow} />
      <SideWaves side="left" id="gx-home-clients-wave" particleClassName={styles.darkParticle} />
      <SideWaves side="right" id="gx-home-clients-wave" particleClassName={styles.darkParticle} />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className={`${premium.frame} rounded-[26px] px-3 py-4 sm:px-5 sm:py-5 lg:px-6 lg:py-6`}
        >
          <div className="flex flex-col gap-3 sm:gap-4">
            {rows.map((items, rowIndex) => (
              <MarqueeRow
                key={rowIndex}
                items={items}
                rowIndex={rowIndex}
                direction={rowIndex === 0 ? "left" : "right"}
                loopSeconds={rowIndex === 0 ? 40 : 46}
                running={running}
                interactive={interactive}
              />
            ))}
          </div>
        </motion.div>

        {!reducedMotion && (
          <div className="mt-3 flex justify-center">
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? "Pause client logos" : "Play client logos"}
              title={playing ? "Pause" : "Play"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-indigo-200/80 bg-white/80 text-indigo-600 shadow-[0_6px_16px_-10px_rgba(79,70,229,0.6)] backdrop-blur transition-colors hover:border-violet-300 hover:text-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-cyan-300 dark:hover:border-cyan-300/40 dark:hover:text-white"
            >
              {playing ? <Pause className="h-3.5 w-3.5" aria-hidden /> : <Play className="h-3.5 w-3.5" aria-hidden />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
