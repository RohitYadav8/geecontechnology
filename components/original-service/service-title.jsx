"use client";

import { motion } from "motion/react";

/* Page title in the homepage hero style: the last ~40% of the words get the
   hero gradient and an animated underline (same rule as the homepage hero). */

function splitTitle(title) {
  const words = title.split(" ");
  const start = words.length - Math.max(1, Math.floor(words.length * 0.4));
  return [words.slice(0, start).join(" "), words.slice(start).join(" ")];
}

export function ServiceTitle({ title }) {
  const [lead, highlight] = splitTitle(title);

  return (
    <motion.h1
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="mx-auto max-w-4xl text-[36px] font-extrabold leading-[1.12] tracking-[-0.035em] text-white sm:text-5xl lg:text-[60px]"
    >
      {lead && <span>{lead} </span>}
      <span className="relative inline-block">
        <span className="gx-grad-text-hero">{highlight}</span>
        <svg aria-hidden className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 200 12" preserveAspectRatio="none">
          <motion.path
            d="M2 9 C60 2 140 2 198 7"
            fill="none"
            stroke="url(#gx-service-underline)"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          />
          <defs>
            <linearGradient id="gx-service-underline" x1="0" x2="1">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#c084fc" />
            </linearGradient>
          </defs>
        </svg>
      </span>
    </motion.h1>
  );
}
