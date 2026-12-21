"use client";

import { motion, useReducedMotion } from "motion/react";

const FLIGHT = "M14 262 C 80 200, 120 250, 190 150 S 320 60, 392 40";

/** Decorative 3D-style resume: floating document, paper plane, orbit, particles. */
export function ResumeIllustration() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[360px]">
      <svg viewBox="0 0 400 320" className="w-full overflow-visible">
        <defs>
          <linearGradient id="gx-cv-orbit" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="0.4" stopColor="#67e8f9" />
            <stop offset="0.75" stopColor="#c4b5fd" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.2" />
          </linearGradient>
          <radialGradient id="gx-cv-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="0.6" stopColor="#a5f3fc" stopOpacity="0.1" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gx-cv-paper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e0e7ff" />
          </linearGradient>
          <linearGradient id="gx-cv-side" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a5b4fc" />
            <stop offset="1" stopColor="#818cf8" />
          </linearGradient>
          <linearGradient id="gx-cv-avatar" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563eb" />
            <stop offset="0.5" stopColor="#7c3aed" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
          <filter id="gx-cv-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        <ellipse cx="200" cy="170" rx="150" ry="125" fill="url(#gx-cv-glow)" />

        {/* orbit, back half */}
        <g transform="rotate(-14 200 180)">
          <ellipse cx="200" cy="180" rx="170" ry="56" fill="none" stroke="url(#gx-cv-orbit)" strokeWidth="5" opacity="0.3" filter="url(#gx-cv-blur)" />
          <motion.ellipse
            cx="200"
            cy="180"
            rx="170"
            ry="56"
            fill="none"
            stroke="url(#gx-cv-orbit)"
            strokeWidth="1.6"
            strokeDasharray="190 60 50 60"
            animate={reduce ? undefined : { strokeDashoffset: [0, -360] }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          />
        </g>

        <path d={FLIGHT} fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 9" className="gx-trail" />

        {/* resume document (floats) */}
        <motion.g
          animate={reduce ? undefined : { y: [0, -10, 0], rotate: [-4, -2, -4] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "200px 170px" }}
        >
          <ellipse cx="204" cy="302" rx="78" ry="9" fill="#1e1b4b" opacity="0.28" />
          {/* thickness */}
          <path d="M138 62 L270 62 L278 70 L278 290 L146 290 L138 282Z" fill="url(#gx-cv-side)" />
          <rect x="130" y="54" width="140" height="228" rx="14" fill="url(#gx-cv-paper)" />
          {/* profile avatar */}
          <circle cx="170" cy="98" r="22" fill="url(#gx-cv-avatar)" />
          <circle cx="170" cy="92" r="8" fill="#ffffff" />
          <path d="M156 112 a14 12 0 0 1 28 0" fill="#ffffff" />
          <rect x="202" y="86" width="52" height="8" rx="4" fill="#4f46e5" opacity="0.8" />
          <rect x="202" y="102" width="38" height="6" rx="3" fill="#a5b4fc" />
          {/* animated document lines */}
          {[140, 156, 172, 196, 212, 228, 244].map((y, i) => (
            <motion.rect
              key={y}
              x="148"
              y={y}
              height="6"
              rx="3"
              fill={i === 3 ? "#7c3aed" : i % 3 === 0 ? "#818cf8" : "#c7d2fe"}
              initial={{ width: i === 3 ? 50 : 100 - (i % 3) * 18 }}
              animate={reduce ? undefined : { width: [20, i === 3 ? 50 : 104 - (i % 3) * 18, i === 3 ? 50 : 104 - (i % 3) * 18] }}
              transition={{ duration: 3.6, delay: i * 0.18, repeat: Infinity, repeatDelay: 1.6, ease: "easeOut", times: [0, 0.45, 1] }}
            />
          ))}
        </motion.g>

        {/* decorative checkmark badge */}
        <motion.g
          animate={reduce ? undefined : { y: [0, -6, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "282px 240px" }}
        >
          <circle cx="282" cy="240" r="24" fill="#22c55e" opacity="0.25" />
          <circle cx="282" cy="240" r="18" fill="url(#gx-cv-avatar)" stroke="#ffffff" strokeWidth="3" />
          <path d="M274 240 l6 6 10 -11" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>

        {/* orbit, front half */}
        <g transform="rotate(-14 200 180)">
          <path d="M30 180 A170 56 0 0 0 370 180" fill="none" stroke="url(#gx-cv-orbit)" strokeWidth="1.6" opacity="0.9" />
        </g>

        {!reduce &&
          [0, 1, 2].map((i) => (
            <circle key={i} r={i === 1 ? 3 : 4} fill={i === 2 ? "#c4b5fd" : "#ffffff"}>
              <animateMotion
                dur={`${12 + i * 3}s`}
                begin={`${-i * 4}s`}
                repeatCount="indefinite"
                path="M30 180 A170 56 0 1 0 370 180 A170 56 0 1 0 30 180"
                rotate="0"
              />
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2.4s" repeatCount="indefinite" />
            </circle>
          ))}

        {/* drifting particles */}
        {[
          [56, 80, 2.5],
          [350, 250, 2],
          [320, 24, 3],
          [80, 296, 2],
          [372, 140, 2.5],
          [110, 40, 2],
        ].map(([x, y, r], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill="#ffffff"
            initial={{ opacity: 0.5 }}
            animate={reduce ? undefined : { opacity: [0.25, 1, 0.25], y: [0, -8, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

        {/* paper plane on a curved path */}
        {reduce ? (
          <g transform="translate(340 52) rotate(-18)">
            <path d="M-22 4 L22 -10 L6 16 L-2 6Z" fill="#ffffff" />
            <path d="M-2 6 L22 -10 L2 12Z" fill="#c7d2fe" />
          </g>
        ) : (
          <g>
            <g>
              <path d="M-22 4 L22 -10 L6 16 L-2 6Z" fill="#ffffff" />
              <path d="M-2 6 L22 -10 L2 12Z" fill="#c7d2fe" />
              <path d="M-2 6 L0 16 L4 12Z" fill="#a5b4fc" />
            </g>
            <animateMotion dur="7.5s" repeatCount="indefinite" path={FLIGHT} rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1" />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.85;1" dur="7.5s" repeatCount="indefinite" />
          </g>
        )}
      </svg>
    </div>
  );
}
