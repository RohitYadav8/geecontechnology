"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, MotionConfig } from "motion/react";

import { Building2, MapPin, Briefcase, Mail } from "lucide-react";

import { GlobeFallback } from "../../../components/contact/globe-parts";
import { ContactFormSection } from "../../../components/contact/contact-form-section";

/* The animated globe is client-only and loaded lazily; a static globe of the same size shows meanwhile */
const OfficeGlobe = dynamic(() => import("../../../components/contact/office-globe"), {
  ssr: false,
  loading: () => <GlobeFallback />,
});

const offices = [
  {
    icon: Building2,
    title: "Head Office -> UK",
    lines: [
      "Trading as Visualytes Limited",
      "Cumberland House,",
      "Southampton,",
      "SO15 2BG.",
    ],
    email: "info@geecontechnology.com",
    image: "/images/contact/uk-city.svg",
  },
  {
    icon: MapPin,
    title: "Asia Corporate Office",
    lines: [
      "Row House 20, Golden Nest,",
      "Phase III, Mira-Bhayandar Road,",
      "Bhayandar East, Thane-401105.",
    ],
    email: "info@geecontechnology.com",
    image: "/images/contact/mumbai-city.svg",
  },
  {
    icon: Briefcase,
    title: "Career With Us",
    lines: [
      "Come on, join US. And we will help",
      "You to explore your values and",
      "valuate your skills.",
    ],
    email: null,
    image: "/images/contact/careers-team.svg",
  },
];

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: EASE },
};

export default function ContactUsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="gx-contact-page flex min-h-screen flex-col overflow-hidden">
        <main className="relative flex-1">
          {/* ================= HERO + GLOBE ================= */}

          <section className="gx-contact-hero relative overflow-hidden px-5 pb-10 pt-14 text-center sm:px-8 sm:pt-20 lg:px-10">
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
            >
              <path className="gx-flow-line" d="M0 640 C260 560 520 700 820 620 S1260 540 1440 600" fill="none" stroke="#7c3aed" strokeOpacity="0.25" strokeWidth="1.5" />
              <path d="M0 700 C300 630 600 760 900 690 S1300 620 1440 660" fill="none" stroke="#06b6d4" strokeOpacity="0.22" strokeWidth="1.2" />
              <path d="M0 180 C340 120 700 230 1060 150 S1380 110 1440 130" fill="none" stroke="#2563eb" strokeOpacity="0.16" strokeWidth="1.2" />
            </svg>

            <div className="relative mx-auto max-w-3xl">
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="text-[46px] font-extrabold leading-[1.04] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-[76px] dark:text-white"
              >
                Contact{" "}
                <span className="bg-gradient-to-r from-[#06B6D4] via-[#22d3ee] to-[#2563EB] bg-clip-text text-transparent dark:from-cyan-200 dark:via-cyan-300 dark:to-sky-400">
                  Us
                </span>
              </motion.h1>

              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
                className="mx-auto mt-5 block h-1 w-20 origin-center rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4]"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
                className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300"
              >
                Have a project in mind, or just want to say hello? We&apos;d love to hear from you.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
              className="relative mx-auto mt-6 w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[540px]"
            >
              <OfficeGlobe />
            </motion.div>
          </section>

          {/* ================= OFFICE CARDS ================= */}

          <section className="relative z-10 px-4 sm:px-6 lg:px-10">
            <div className="mx-auto grid max-w-7xl items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {offices.map((office, index) => (
                <motion.div
                  key={office.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: index * 0.08 }}
                  className="h-full sm:last:col-span-2 lg:last:col-span-1"
                >
                  <div className="group h-full rounded-[22px] bg-gradient-to-br from-[#2563EB]/80 via-[#7C3AED]/70 to-[#06B6D4]/80 p-px shadow-[0_28px_60px_-30px_rgba(76,29,149,0.65)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_36px_70px_-28px_rgba(76,29,149,0.8)]">
                    <div className="relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-[21px] bg-[#0a1230] p-7 text-white">
                      <Image
                        src={office.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                      />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#070d24]/95 via-[#0a1230]/75 to-[#0a1230]/25" />
                      <div aria-hidden className="absolute inset-0 bg-white/[0.03] backdrop-blur-[1.5px]" />

                      <div className="relative flex h-full flex-col">
                        <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#2563EB] via-[#7C3AED] to-[#06B6D4] text-white shadow-lg shadow-violet-500/30 transition-transform duration-300 group-hover:-rotate-6">
                          <office.icon size={21} strokeWidth={1.9} />
                        </span>

                        <h3 className="mt-5 text-[15px] font-extrabold uppercase tracking-wide">
                          {office.title}
                        </h3>

                        <div className="mt-3 space-y-0.5 text-[14px] leading-6 text-slate-200/90">
                          {office.lines.map((line, i) => (
                            <p key={i}>{line}</p>
                          ))}
                        </div>

                        {office.email && (
                          <a
                            href={`mailto:${office.email}`}
                            className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-[14px] font-bold text-cyan-200 transition-colors hover:text-white"
                          >
                            <Mail size={15} />
                            <span>{office.email}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ================= FORM ================= */}

          <ContactFormSection />
        </main>

      </div>
    </MotionConfig>
  );
}
