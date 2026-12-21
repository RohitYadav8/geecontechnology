"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import {
  ArrowRight,
  Cloud,
  Code2,
  Headset,
  LayoutTemplate,
  Search,
  Server,
  Share2,
  type LucideIcon,
} from "lucide-react";

import { serviceArt, SupportArt } from "./service-illustrations";

export type Service = {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  href: string;
  order: number;
};

const icons: Record<string, LucideIcon> = {
  "website-development": LayoutTemplate,
  "customised-software-development": Code2,
  "vps-dedicated-servers": Server,
  "cloud-services": Cloud,
  "search-engine-optimization": Search,
  "social-media-marketing-services": Share2,
  "software-support-maintenance": Headset,
};

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const imageLeft = index % 2 === 0;
  const ref = useRef<HTMLElement>(null);
  /* decorative SVG animations run only while the card is on screen */
  const onScreen = useInView(ref, { margin: "100px" });

  const Art = serviceArt[service.slug] ?? SupportArt;
  const Icon = icons[service.slug] ?? LayoutTemplate;

  /* subtle mouse parallax on the illustration */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 120, damping: 18 });
  const y = useSpring(my, { stiffness: 120, damping: 18 });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 16);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 12);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, x: imageLeft ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: EASE }}
      className={`gx-anim-border group rounded-[28px] p-[1.5px] shadow-[0_30px_80px_-45px_rgba(49,46,129,0.45)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_90px_-40px_rgba(124,58,237,0.45)] dark:shadow-[0_30px_80px_-45px_rgba(37,99,235,0.45)] ${
        onScreen ? "" : "gx-sv-paused"
      }`}
    >
      <div className="grid overflow-hidden rounded-[26.5px] bg-white/90 p-3 backdrop-blur-xl lg:grid-cols-2 dark:bg-[#0b1330]/90">
        {/* Illustration */}
        <div
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className={`gx-sv-stage relative aspect-[4/3] overflow-hidden rounded-[22px] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[360px] ${
            imageLeft ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <span aria-hidden className="absolute -left-10 top-6 h-40 w-40 rounded-full bg-cyan-300/30 blur-3xl dark:bg-cyan-500/20" />
          <span aria-hidden className="absolute -right-8 bottom-4 h-44 w-44 rounded-full bg-violet-300/35 blur-3xl dark:bg-violet-600/25" />
          <motion.div style={{ x, y }} className="absolute inset-0 p-4 sm:p-6">
            <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
              <Art id={`sv-${service.slug}`} />
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.09, delayChildren: 0.2 }}
          className={`flex flex-col justify-center px-4 py-8 sm:px-8 sm:py-10 lg:px-12 ${
            imageLeft ? "lg:order-2" : "lg:order-1"
          }`}
        >
          {[
            <span
              key="icon"
              className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 via-violet-100 to-cyan-100 text-violet-700 ring-1 ring-violet-200/70 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 dark:from-blue-500/20 dark:via-violet-500/20 dark:to-cyan-500/20 dark:text-cyan-200 dark:ring-white/10"
            >
              <Icon size={26} strokeWidth={1.9} />
            </span>,
            <h2
              key="title"
              className="mt-6 text-2xl font-extrabold leading-tight tracking-[-0.03em] text-slate-950 sm:text-[30px] dark:text-white"
            >
              {service.title}
            </h2>,
            <span
              key="line"
              aria-hidden
              className="mt-4 block h-1 w-12 rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] transition-all duration-500 group-hover:w-20"
            />,
            <p key="desc" className="mt-5 text-[15px] leading-8 text-slate-600 dark:text-slate-300/90">
              {service.description}
            </p>,
            <div key="cta" className="mt-8">
              <Link
                href={service.href || `/${service.slug}`}
                className="gx-cta-glow group/link relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] bg-[length:170%_100%] bg-left px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_12px_28px_-10px_rgba(124,58,237,0.6)] outline-none transition-all duration-500 hover:-translate-y-0.5 hover:bg-right focus-visible:ring-4 focus-visible:ring-violet-400/50 active:translate-y-0 active:scale-[0.97]"
              >
                Read More
                <ArrowRight size={15} className="transition-transform duration-300 group-hover/link:translate-x-1" />
              </Link>
            </div>,
          ].map((child, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
              }}
            >
              {child}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.article>
  );
}
