"use client";

import { motion } from "motion/react";

const EASE = [0.21, 0.47, 0.32, 0.98];

/** Fades + slides children in once they scroll into view. */
export function Reveal({ children, delay = 0, y = 28, className, as = "div" }) {
  const Tag = motion[as] ?? motion.div;

  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

/** Staggers the reveal of its RevealItem children. */
export function RevealGroup({ children, className, stagger = 0.1 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 26 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Small gradient bar used under section headings (as in the reference). */
export function HeadingBar({ className = "" }) {
  return (
    <motion.span
      aria-hidden
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
      className={`block h-[4px] w-14 origin-left rounded-full bg-gradient-to-r from-blue-600 via-violet-500 to-cyan-400 ${className}`}
    />
  );
}
