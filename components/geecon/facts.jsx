"use client";

import { motion } from "motion/react";
import { Database, GraduationCap, TrendingUp } from "lucide-react";

import { facts } from "../../lib/home-data";
import { HeadingBar, Reveal, RevealGroup, RevealItem } from "./reveal";

/* Icon + colour per fact (keyed by the original icon name). */
const factStyles = {
  award: { Icon: Database, tile: "from-blue-500 via-indigo-500 to-violet-500", glow: "shadow-indigo-500/30" },
  briefcase: { Icon: TrendingUp, tile: "from-pink-500 via-fuchsia-500 to-violet-500", glow: "shadow-fuchsia-500/30" },
  megaphone: { Icon: GraduationCap, tile: "from-cyan-400 via-sky-500 to-blue-600", glow: "shadow-sky-500/30" },
};

export function Facts() {
  return (
    <section className="gx-section-soft relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Heading row */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-0">
          <Reveal className="lg:pr-10">
            <span className="gx-grad-text text-[12px] font-extrabold uppercase tracking-[0.2em]">Who we are</span>
            <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-900 sm:text-[40px] dark:text-white">
              Some facts to know
            </h2>
            <HeadingBar className="mt-5" />
          </Reveal>

          <Reveal delay={0.1} className="lg:border-l lg:border-slate-300/70 lg:pl-10 dark:lg:border-white/10">
            <p className="text-[15px] leading-8 text-slate-600 dark:text-slate-300/90">
              We are a diverse team of competent, dynamic and experienced individuals passionate about our work and
              company. Our ascendancy lies in business and management consultancy, development of online/offline
              software solutions and IT consulting and brand management. Geecon is a firm driven by creativity,
              inventiveness, innovation and team work. We endeavor to ensure customer satisfaction and achieve customer
              confidence. We care for and value our esteemed customers and believe in creating fulfilling business
              relationships.
            </p>
          </Reveal>
        </div>

        {/* Facts */}
        <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3 md:gap-0">
          {facts.map((fact, i) => {
            const style = factStyles[fact.icon] ?? factStyles.award;
            const { Icon } = style;
            return (
              <RevealItem
                key={fact.title}
                className={`h-full md:px-8 ${i === 0 ? "md:pl-0" : "md:border-l md:border-slate-300/70 dark:md:border-white/10"} ${
                  i === facts.length - 1 ? "md:pr-0" : ""
                }`}
              >
                <article className="group h-full rounded-3xl border border-slate-200/80 bg-white/70 p-6 shadow-[0_20px_50px_-35px_rgba(30,41,99,0.35)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 md:border-transparent md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none dark:border-white/[0.07] dark:bg-white/[0.03] md:dark:border-transparent md:dark:bg-transparent">
                  <motion.div
                    whileHover={{ rotate: -6, scale: 1.06 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${style.tile} text-white shadow-lg ${style.glow}`}
                  >
                    <Icon size={24} strokeWidth={1.9} />
                  </motion.div>
                  <h3 className="mt-5 text-[18px] font-bold text-slate-900 dark:text-white">{fact.title}</h3>
                  <p className="mt-2 text-[14px] leading-7 text-slate-600 dark:text-slate-400">{fact.description}</p>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
