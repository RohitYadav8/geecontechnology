"use client";

import { motion } from "motion/react";

import premium from "../../../components/premium/premium.module.css";
import { SideWaves } from "../../../components/premium/side-waves";
import styles from "./products.module.css";

const EASE = [0.21, 0.47, 0.32, 0.98];

export function ProductsHero({ title, intro }) {
  return (
    <section className={`${premium.hero} relative isolate overflow-hidden px-4 pb-12 pt-16 text-center sm:px-6 sm:pb-16 sm:pt-20 lg:px-10 lg:pt-24`}>
      <SideWaves side="left" id="gx-products-wave" />
      <SideWaves side="right" id="gx-products-wave" />

      <div className="relative mx-auto max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="text-[42px] font-extrabold leading-[1.1] tracking-[-0.04em] sm:text-6xl lg:text-[72px]"
        >
          <span className={styles.heroWord}>{title}</span>
        </motion.h1>

        <motion.span
          aria-hidden
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          className={`${premium.underline} ${styles.underlineFlow} mx-auto mt-6 block h-[4px] w-28 rounded-full sm:w-36`}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className={`${premium.frame} mx-auto mt-10 max-w-5xl rounded-[26px] px-6 py-7 sm:px-10 sm:py-9 lg:px-14`}
        >
          <p className="text-[15.5px] font-medium leading-8 text-slate-700 sm:text-[17px] sm:leading-9 dark:text-slate-200">{intro}</p>
        </motion.div>
      </div>
    </section>
  );
}
