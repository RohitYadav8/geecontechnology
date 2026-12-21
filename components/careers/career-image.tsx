"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/** Career visual with animated gradient frame, light trails, float, parallax and hover zoom. */
export function CareerImage() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 120, damping: 18 });
  const y = useSpring(my, { stiffness: 120, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * -16);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * -16);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[460px]"
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* soft glow */}
      <span aria-hidden className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-[#2563EB]/30 via-[#7C3AED]/25 to-[#06B6D4]/30 blur-2xl dark:from-[#2563EB]/40 dark:to-[#06B6D4]/40" />

      <div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="gx-anim-border group relative rounded-[28px] p-[2px] shadow-[0_30px_70px_-30px_rgba(91,33,182,0.55)]"
      >
        <div className="relative aspect-[5/6] overflow-hidden rounded-[26px] bg-[#0a1240]">
          <motion.div style={{ x, y }} className="absolute -inset-4">
            <Image
              src="/images/careers/career-growth.svg"
              alt="Business and technology professionals climbing glowing growth steps in a modern office"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 460px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          </motion.div>
          <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[26px] ring-1 ring-inset ring-white/15" />
        </div>

        {/* animated light trails around the frame */}
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
          <rect x="1" y="1" style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)" }} rx="27" pathLength="100" fill="none" stroke="#a5f3fc" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 90" className="gx-frame-trail" />
          <rect x="1" y="1" style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)" }} rx="27" pathLength="100" fill="none" stroke="#c4b5fd" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 90" className="gx-frame-trail gx-frame-trail-2" />
        </svg>
      </div>
    </motion.div>
  );
}
