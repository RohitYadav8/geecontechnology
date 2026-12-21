"use client";

import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";

import { CareerImage } from "../../../components/careers/career-image";
import { ApplicationForm } from "../../../components/careers/application-form";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

const paragraph = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/* Small floating particles in the hero (fixed positions: no hydration mismatch) */
const particles = [
  { left: "8%", top: "30%", size: 6, delay: 0 },
  { left: "18%", top: "70%", size: 4, delay: 1.2 },
  { left: "30%", top: "18%", size: 3, delay: 0.6 },
  { left: "70%", top: "24%", size: 5, delay: 0.3 },
  { left: "82%", top: "62%", size: 4, delay: 1.6 },
  { left: "92%", top: "36%", size: 3, delay: 0.9 },
  { left: "56%", top: "78%", size: 3, delay: 2 },
];

export default function CareersPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="gx-careers-page relative min-h-screen">
        <main className="relative flex-1 overflow-hidden">
          {/* ================= HERO ================= */}

          <section className="gx-hero-bg relative overflow-hidden px-6 pb-40 pt-20 text-center text-white sm:px-8 sm:pb-44 sm:pt-24 lg:px-10">
            {/* grid pattern */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />

            {/* animated waves */}
            <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 600" preserveAspectRatio="none">
              <path className="gx-flow-line" d="M0 420 C240 340 520 480 820 400 S1260 330 1440 380" fill="none" stroke="#a5f3fc" strokeOpacity="0.45" strokeWidth="1.5" />
              <path d="M0 470 C300 400 620 530 920 460 S1300 400 1440 430" fill="none" stroke="#c4b5fd" strokeOpacity="0.35" strokeWidth="1.2" />
              <path className="gx-flow-line" d="M0 130 C340 70 700 180 1060 110 S1380 70 1440 90" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.2" />
            </svg>
            <span aria-hidden className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-cyan-300/30 blur-3xl" />
            <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-violet-300/35 blur-3xl" />

            {/* floating particles */}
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
                className="text-[46px] font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[76px]"
              >
                Career With{" "}
                <span className="bg-gradient-to-r from-cyan-200 via-cyan-300 to-sky-300 bg-clip-text text-transparent">Us</span>
              </motion.h1>

              <motion.span
                aria-hidden
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
                className="gx-underline-flow mx-auto mt-6 block h-1 w-24 origin-center rounded-full"
              />
            </div>
          </section>

          {/* ================= CAREER INFORMATION ================= */}

          <section className="relative z-10 mx-auto -mt-28 max-w-7xl px-4 pb-20 sm:-mt-32 sm:px-6 lg:px-10 lg:pb-24">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="gx-anim-border rounded-[32px] p-[1.5px] shadow-[0_40px_100px_-40px_rgba(49,46,129,0.45)] dark:shadow-[0_40px_100px_-40px_rgba(37,99,235,0.4)]"
            >
              <div className="grid items-center gap-10 rounded-[30.5px] bg-white/90 p-6 backdrop-blur-xl sm:p-10 lg:grid-cols-[60fr_40fr] lg:gap-12 lg:p-12 dark:bg-[#0b1330]/90">
                {/* Text */}
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ staggerChildren: 0.08 }}
                  className="max-w-3xl"
                >
                  <motion.p
                    variants={paragraph}
                    className="text-xl font-bold leading-8 tracking-[-0.02em] text-slate-950 sm:text-[26px] sm:leading-10 dark:text-white"
                  >
                    Come on, join US. And we will help You to explore your values and valuate your skills.
                  </motion.p>
                  <motion.span
                    variants={paragraph}
                    aria-hidden
                    className="mt-5 block h-1 w-14 rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4]"
                  />

                  <div className="mt-7 space-y-5 text-[15px] leading-7 text-slate-600 dark:text-slate-300/90">
                    <motion.p variants={paragraph}>
                      <span className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] bg-clip-text font-extrabold text-transparent dark:from-sky-300 dark:to-violet-300">
                        Geecon
                      </span>{" "}
                      Group has many years experience of providing software solutions and affordable services for small,
                      mid and large companies &amp; corporations. We also provide services in different industries like
                      Resourcing, Corporate Training and Design. We have the history of working hard to ensure the customer
                      confidence in us and have mission to continue the same with the dedication to serve our customers. we
                      care about and will never change it as this is our heritage.
                    </motion.p>

                    <motion.p variants={paragraph}>
                      The first appeal: you are the star. All we want to know is: Are you capable enough to
                      &lsquo;outcast&rsquo; the dreams in you?
                    </motion.p>

                    <motion.p variants={paragraph}>
                      At Geecon Technology, we believe in &lsquo;optimism&rsquo;. After lots of efforts we decided to throw out
                      the &lsquo;creative persona test&rsquo; among you.
                    </motion.p>

                    <motion.p variants={paragraph}>
                      Once you realise you have the &lsquo;stardom&rsquo; in you, unleash it. The world is yours, and your
                      career is ready to go heights.
                    </motion.p>

                    <motion.p variants={paragraph}>
                      Explore yourselves with us. Valuate your skills. Take the test, take the challenge. This is our work
                      &lsquo;pledge&rsquo;.
                    </motion.p>

                    <motion.p variants={paragraph}>
                      If you think you have your own rules, you are most welcome to share them with us.
                    </motion.p>

                    <motion.blockquote
                      variants={paragraph}
                      className="rounded-r-2xl border-l-[3px] border-violet-500/70 bg-gradient-to-r from-violet-50/80 to-transparent py-3 pl-5 pr-3 italic text-slate-700 dark:border-cyan-400/60 dark:from-white/[0.04] dark:text-slate-200"
                    >
                      &ldquo;The world is a paradox of &lsquo;changes&rsquo;. The winner is never announced. I will strive hard
                      to make upliftments, and ultimately &lsquo;unleash&rsquo; my skill and creativity to be a part of the
                      revolution. I am futuristic, workaholic, but at the same time, I love &lsquo;making&rsquo; changes to
                      the system. And I also accept &lsquo;changes&rsquo;. I am revolutionary. I have a dream. I
                      dream.&rdquo;
                    </motion.blockquote>

                    <motion.p variants={paragraph}>We want fresh or experienced candidates for our described services.</motion.p>
                  </div>

                  <motion.div variants={paragraph} className="mt-8">
                    <Link
                      href="/careers/openings"
                      className="gx-cta-glow group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] bg-[length:170%_100%] bg-left px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(124,58,237,0.6)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-right active:translate-y-0 active:scale-[0.98]"
                    >
                      <BriefcaseBusiness size={17} className="transition-transform duration-300 group-hover:-rotate-6" />
                      View Openings
                      <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </motion.div>
                </motion.div>

                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
                >
                  <CareerImage />
                </motion.div>
              </div>
            </motion.div>
          </section>

          {/* ================= APPLICATION FORM ================= */}

          <ApplicationForm />
        </main>
      </div>
    </MotionConfig>
  );
}
