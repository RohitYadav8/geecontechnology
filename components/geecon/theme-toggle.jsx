"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

import { useTheme } from "../theme-provider";

/**
 * Sun / moon switch. The theme itself (and its localStorage persistence)
 * lives in the shared ThemeProvider; this adds a short, smooth colour
 * transition across the page while switching.
 */
export function ThemeToggle({ className = "", variant = "default" }) {
  const { theme, setTheme } = useTheme();
  // false during SSR / hydration, true afterwards (avoids an icon mismatch)
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const isDark = theme === "dark";

  function toggle() {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduce) {
      root.classList.add("theme-switching");
      window.setTimeout(() => root.classList.remove("theme-switching"), 500);
    }

    setTheme(isDark ? "light" : "dark");
  }

  const base =
    variant === "glass"
      ? "relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/35 bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_24px_-10px_rgba(15,10,80,0.6)] backdrop-blur-xl transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-12 sm:w-12"
      : "relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-violet-300 hover:text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/[0.06] dark:text-amber-300 dark:hover:border-violet-400/40";

  if (!mounted) {
    return <span aria-hidden className={`${base} ${className}`} />;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`${base} ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          initial={{ y: 14, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -14, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="flex"
        >
          {isDark ? <Sun size={variant === "glass" ? 20 : 17} /> : <Moon size={variant === "glass" ? 20 : 17} fill={variant === "glass" ? "currentColor" : "none"} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
