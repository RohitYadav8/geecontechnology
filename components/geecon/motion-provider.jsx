"use client";

import { MotionConfig } from "motion/react";

/** Makes every Framer Motion animation on the page respect prefers-reduced-motion. */
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
