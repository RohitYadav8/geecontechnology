"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "motion/react";

import styles from "./clientele.module.css";
import premium from "../../../components/premium/premium.module.css";

const EASE = [0.21, 0.47, 0.32, 0.98];

/* Cursor effects (spotlight + tilt) only for a real mouse, never on touch,
   and never when the visitor prefers reduced motion. */
const POINTER_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(callback) {
  const media = window.matchMedia(POINTER_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function useFinePointer() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(POINTER_QUERY).matches,
    () => false
  );
}

function LogoCard({ client, index, interactive }) {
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
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 5) * 0.07, ease: EASE }}
    >
      <div
        ref={cardRef}
        onPointerEnter={handleEnter}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={`${styles.card} h-[92px] sm:h-[104px] lg:h-[112px]`}
      >
        <span aria-hidden className={styles.spotlight} />
        <span className={styles.plate}>
          <span className={`${styles.logo} absolute inset-1.5 block sm:inset-2`}>
            <Image
              src={client.logo}
              alt={client.name}
              fill
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
              className="object-contain"
            />
          </span>
        </span>
        <span aria-hidden className={styles.cardRing} />
        <span aria-hidden className={styles.shine} />
      </div>
    </motion.div>
  );
}

export function ClientLogoWall({ clients }) {
  const interactive = useFinePointer();

  return (
    <div className={`${premium.frame} rounded-[28px] p-3 sm:p-6 lg:p-8`}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 lg:gap-5">
        {clients.map((client, index) => (
          <LogoCard key={client.id} client={client} index={index} interactive={interactive} />
        ))}
      </div>
    </div>
  );
}
