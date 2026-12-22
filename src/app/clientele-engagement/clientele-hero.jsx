"use client";

import { motion } from "motion/react";

import premium from "../../../components/premium/premium.module.css";
import { SideWaves } from "../../../components/premium/side-waves";

const EASE = [0.21, 0.47, 0.32, 0.98];

export function ClienteleHero({ description }) {
  return (
    <section className={`${premium.hero} relative isolate overflow-hidden px-6 pb-16 pt-16 text-center sm:px-8 sm:pb-20 sm:pt-20 lg:px-10 lg:pb-24 lg:pt-24`}>
      <SideWaves side="left" id="gx-clientele-wave" />
      <SideWaves side="right" id="gx-clientele-wave" />

      <div className="relative mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="text-[38px] font-extrabold leading-[1.1] tracking-[-0.04em] text-slate-900 sm:text-6xl lg:text-[68px] dark:text-white"
        >
          Clientele &amp; <span className={premium.gradWord}>Engagement</span>
        </motion.h1>

        <motion.span
          aria-hidden
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className={`${premium.underline} mx-auto mt-6 block h-[4px] w-28 rounded-full sm:w-36`}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
          className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
