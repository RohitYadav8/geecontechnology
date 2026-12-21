"use client";

import { motion, useReducedMotion } from "motion/react";

/* Curved flight path of the paper plane (viewBox 400 x 320) */
const FLIGHT = "M18 250 C 70 170, 150 210, 210 120 S 330 40, 392 58";

/**
 * Decorative 3D-style envelope: floating envelope and letter, a paper plane
 * flying along a dotted curve, a glowing gradient orbit with particles.
 */
export function EnvelopeIllustration() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[360px]">
      <svg viewBox="0 0 400 320" className="w-full overflow-visible">
        <defs>
          <linearGradient id="gx-orbit" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="0.35" stopColor="#67e8f9" />
            <stop offset="0.7" stopColor="#c4b5fd" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.2" />
          </linearGradient>
          <radialGradient id="gx-env-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="0.6" stopColor="#a5f3fc" stopOpacity="0.12" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gx-env-back" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e0e7ff" />
            <stop offset="1" stopColor="#a5b4fc" />
          </linearGradient>
          <linearGradient id="gx-env-flap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#818cf8" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="gx-env-side" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#c7d2fe" />
            <stop offset="1" stopColor="#eef2ff" />
          </linearGradient>
          <linearGradient id="gx-env-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#dbe4ff" />
          </linearGradient>
          <linearGradient id="gx-env-letter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e0f2fe" />
          </linearGradient>
          <filter id="gx-soft-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        {/* soft light behind the envelope */}
        <ellipse cx="200" cy="175" rx="150" ry="120" fill="url(#gx-env-glow)" />

        {/* glowing elliptical orbit (back half sits behind the envelope) */}
        <g transform="rotate(-12 200 178)">
          <ellipse cx="200" cy="178" rx="168" ry="58" fill="none" stroke="url(#gx-orbit)" strokeWidth="5" opacity="0.35" filter="url(#gx-soft-glow)" />
          <motion.ellipse
            cx="200"
            cy="178"
            rx="168"
            ry="58"
            fill="none"
            stroke="url(#gx-orbit)"
            strokeWidth="1.6"
            strokeDasharray="200 60 40 60"
            animate={reduce ? undefined : { strokeDashoffset: [0, -360] }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          />
        </g>

        {/* dotted trail + paper plane flying along the curve */}
        <path d={FLIGHT} fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 9" className="gx-trail" />

        {/* envelope (floats) */}
        <motion.g
          animate={reduce ? undefined : { y: [0, -9, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ellipse cx="200" cy="292" rx="96" ry="10" fill="#1e1b4b" opacity="0.28" />
          <rect x="96" y="150" width="208" height="124" rx="16" fill="url(#gx-env-back)" />
          <path d="M96 166 L200 104 L304 166Z" fill="url(#gx-env-flap)" />

          {/* letter (moves gently up and down out of the envelope) */}
          <motion.g
            animate={reduce ? undefined : { y: [0, -16, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          >
            <rect x="120" y="112" width="160" height="118" rx="10" fill="url(#gx-env-letter)" />
            <rect x="140" y="132" width="78" height="9" rx="4.5" fill="#6366f1" opacity="0.75" />
            <rect x="140" y="150" width="120" height="7" rx="3.5" fill="#a5b4fc" />
            <rect x="140" y="164" width="104" height="7" rx="3.5" fill="#a5b4fc" />
            <rect x="140" y="178" width="112" height="7" rx="3.5" fill="#c7d2fe" />
          </motion.g>

          <path d="M96 166 L200 232 L96 274Z" fill="url(#gx-env-side)" />
          <path d="M304 166 L200 232 L304 274Z" fill="url(#gx-env-side)" />
          <path d="M96 274 L184 214 Q200 204 216 214 L304 274Z" fill="url(#gx-env-front)" />
          <circle cx="200" cy="238" r="15" fill="#7c3aed" />
          <path d="M193 238 l5 5 9 -10" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>

        {/* front half of the orbit passes in front of the envelope */}
        <g transform="rotate(-12 200 178)">
          <path d="M32 178 A168 58 0 0 0 368 178" fill="none" stroke="url(#gx-orbit)" strokeWidth="1.6" opacity="0.9" />
        </g>

        {/* orbiting particles */}
        {!reduce &&
          [0, 1, 2].map((i) => (
            <circle key={i} r={i === 1 ? 3 : 4} fill={i === 2 ? "#c4b5fd" : "#ffffff"} opacity="0.95">
              <animateMotion
                dur={`${12 + i * 3}s`}
                begin={`${-i * 4}s`}
                repeatCount="indefinite"
                path="M32 178 A168 58 0 1 0 368 178 A168 58 0 1 0 32 178"
                rotate="0"
              />
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2.4s" repeatCount="indefinite" />
            </circle>
          ))}

        {/* twinkling particles */}
        {[
          [60, 70, 2.5],
          [340, 250, 2],
          [300, 30, 3],
          [90, 290, 2],
          [370, 150, 2.5],
        ].map(([x, y, r], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill="#ffffff"
            initial={{ opacity: 0.5 }}
            animate={reduce ? undefined : { opacity: [0.25, 1, 0.25], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2.8 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

        {/* paper plane */}
        {reduce ? (
          <g transform="translate(330 42) rotate(-18)">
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
            <animateMotion dur="7s" repeatCount="indefinite" path={FLIGHT} rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.45 0 0.55 1" />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.12;0.85;1" dur="7s" repeatCount="indefinite" />
          </g>
        )}
      </svg>
    </div>
  );
}
