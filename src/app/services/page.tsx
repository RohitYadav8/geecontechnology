"use client";

import { useEffect, useState } from "react";
import { motion, MotionConfig } from "motion/react";

import { ServiceCard, type Service } from "../../../components/services/service-card";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

/* fixed positions: no hydration mismatch */
const particles = [
  { left: "6%", top: "28%", size: 5, delay: 0 },
  { left: "16%", top: "66%", size: 3, delay: 1.1 },
  { left: "28%", top: "16%", size: 4, delay: 0.5 },
  { left: "72%", top: "20%", size: 5, delay: 0.3 },
  { left: "84%", top: "58%", size: 3, delay: 1.5 },
  { left: "94%", top: "34%", size: 4, delay: 0.9 },
];

/* network nodes + links drawn on the left of the hero */
const nodes: [number, number][] = [
  [60, 120], [150, 70], [210, 170], [110, 230], [260, 90], [40, 320], [190, 300],
];
const links: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [2, 3], [1, 4], [2, 4], [3, 5], [3, 6], [2, 6],
];

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadServices() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/services", {
          method: "GET",
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.error || "Failed to fetch services.");
        }

        setServices(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Load services error:", error);

        setError(error instanceof Error ? error.message : "Failed to fetch services.");
      } finally {
        setLoading(false);
      }
    }

    loadServices();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="gx-services-page flex min-h-screen flex-col">
        <main className="flex-1 overflow-hidden">
          {/* ================= HERO ================= */}

          <section className="gx-hero-bg relative overflow-hidden px-6 pb-40 pt-20 text-center text-white sm:px-8 sm:pb-44 sm:pt-24 lg:px-10">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />

            {/* digital mesh waves on both sides */}
            <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 600" preserveAspectRatio="none">
              {[0, 1, 2, 3].map((i) => (
                <path
                  key={`l${i}`}
                  className={i % 2 ? "gx-flow-line" : undefined}
                  d={`M0 ${380 + i * 26} C220 ${300 + i * 30} 380 ${520 - i * 12} 560 ${440 + i * 14}`}
                  fill="none"
                  stroke={i % 2 ? "#a5f3fc" : "#c4b5fd"}
                  strokeOpacity={0.4 - i * 0.06}
                  strokeWidth="1.2"
                />
              ))}
              {[0, 1, 2, 3].map((i) => (
                <path
                  key={`r${i}`}
                  className={i % 2 ? undefined : "gx-flow-line"}
                  d={`M880 ${450 + i * 14} C1060 ${520 - i * 12} 1220 ${300 + i * 30} 1440 ${380 + i * 26}`}
                  fill="none"
                  stroke={i % 2 ? "#c4b5fd" : "#a5f3fc"}
                  strokeOpacity={0.4 - i * 0.06}
                  strokeWidth="1.2"
                />
              ))}
            </svg>

            {/* connected network nodes (left) */}
            <svg aria-hidden viewBox="0 0 300 360" className="pointer-events-none absolute left-0 top-10 hidden h-[340px] w-[280px] opacity-70 md:block">
              {links.map(([a, b], i) => (
                <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#a5f3fc" strokeOpacity="0.35" strokeWidth="1" />
              ))}
              {nodes.map(([cx, cy], i) => (
                <circle key={i} className="gx-sv-twinkle" style={{ animationDelay: `${i * 0.4}s` }} cx={cx} cy={cy} r={i % 3 ? 3 : 4.5} fill="#e0f2fe" />
              ))}
            </svg>

            {/* wireframe globe (right) */}
            <svg aria-hidden viewBox="0 0 240 240" className="pointer-events-none absolute -right-10 top-12 hidden h-[300px] w-[300px] opacity-60 md:block lg:right-6">
              <g fill="none" stroke="#c4b5fd" strokeOpacity="0.55" strokeWidth="1">
                <circle cx="120" cy="120" r="96" />
                <ellipse cx="120" cy="120" rx="96" ry="34" />
                <ellipse cx="120" cy="120" rx="96" ry="68" />
                <path d="M24 120 H216" />
              </g>
              <g className="gx-sv-globe" fill="none" stroke="#a5f3fc" strokeOpacity="0.6" strokeWidth="1">
                <ellipse cx="120" cy="120" rx="34" ry="96" />
                <ellipse cx="120" cy="120" rx="68" ry="96" />
                <path d="M120 24 V216" />
              </g>
            </svg>

            {particles.map((p, i) => (
              <motion.span
                key={i}
                aria-hidden
                className="pointer-events-none absolute rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
                style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
                animate={{ y: [0, -14, 0], opacity: [0.35, 0.9, 0.35] }}
                transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
              />
            ))}

            <div className="relative mx-auto max-w-4xl">
              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: EASE }}
                className="text-[44px] font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[76px]"
              >
                IT{" "}
                <span className="bg-gradient-to-r from-sky-200 via-violet-200 to-cyan-200 bg-clip-text text-transparent">Services</span>
              </motion.h1>

              <motion.span
                aria-hidden
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
                className="gx-underline-flow mx-auto mt-6 block h-1 w-24 origin-center rounded-full"
              />

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
                className="mx-auto mt-6 max-w-3xl text-base leading-8 text-indigo-50/90 sm:text-lg"
              >
                Our company develops custom Web site applications and software across a wide range of technology platforms
                to ensure successful implementation of your business strategies and enhancement of your operational
                excellence.
              </motion.p>
            </div>
          </section>

          {/* ================= SERVICES ================= */}

          <section className="relative z-10 -mt-28 px-4 pb-20 sm:-mt-32 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-7xl">
              {loading && (
                <div className="rounded-[28px] border border-slate-100 bg-white px-6 py-20 text-center shadow-[0_40px_100px_-40px_rgba(15,23,42,.35)] dark:border-white/[0.07] dark:bg-[#0b1330]">
                  <span className="brand-grad mx-auto block h-10 w-10 animate-spin rounded-full [mask:radial-gradient(farthest-side,transparent_calc(100%-4px),#000_0)]" />
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Loading services...</p>
                </div>
              )}

              {!loading && error && (
                <div className="rounded-[28px] border border-red-200 bg-red-50 px-6 py-12 text-center shadow-[0_40px_100px_-40px_rgba(15,23,42,.35)] dark:border-red-900/50 dark:bg-red-950/30">
                  <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
              )}

              {!loading && !error && services.length === 0 && (
                <div className="rounded-[28px] border border-slate-100 bg-white px-6 py-20 text-center shadow-[0_40px_100px_-40px_rgba(15,23,42,.35)] dark:border-white/[0.07] dark:bg-[#0b1330]">
                  <p className="text-sm text-slate-500 dark:text-slate-400">No services available.</p>
                </div>
              )}

              {!loading && !error && services.length > 0 && (
                <div className="space-y-8 sm:space-y-10">
                  {services.map((service, index) => (
                    <ServiceCard key={service.id} service={service} index={index} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}
