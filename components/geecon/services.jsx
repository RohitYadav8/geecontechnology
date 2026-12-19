"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CloudCog, Code2, LifeBuoy, Megaphone, Search, Server } from "lucide-react";

import { services } from "../../lib/home-data";
import { HeadingBar, Reveal, RevealGroup, RevealItem } from "./reveal";

/* New imagery + icon per original service id (titles, descriptions and links come from lib/home-data). */
const serviceVisuals = {
  "software-support": { image: "/images/services/software-support.svg", Icon: LifeBuoy, tile: "from-violet-500 to-indigo-600" },
  seo: { image: "/images/services/seo.svg", Icon: Search, tile: "from-cyan-400 to-blue-600" },
  "social-media": { image: "/images/services/social-media.svg", Icon: Megaphone, tile: "from-fuchsia-500 to-violet-600" },
  "custom-development": { image: "/images/services/custom-development.svg", Icon: Code2, tile: "from-blue-500 to-violet-600" },
  "cloud-services": { image: "/images/services/cloud-services.svg", Icon: CloudCog, tile: "from-sky-400 to-indigo-600" },
  "vps-servers": { image: "/images/services/vps-servers.svg", Icon: Server, tile: "from-indigo-500 to-cyan-500" },
};

export function Services() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Heading row (same structure as the facts section) */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-center lg:gap-0">
          <Reveal className="lg:pr-10">
            <span className="gx-grad-text text-[12px] font-extrabold uppercase tracking-[0.2em]">Our Services</span>
            <h2 className="mt-3 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-slate-900 sm:text-[40px] dark:text-white">
              Digital agency focusing on <span className="gx-grad-text">top solutions</span>
            </h2>
            <HeadingBar className="mt-5" />
          </Reveal>

          <Reveal delay={0.1} className="lg:border-l lg:border-slate-300/70 lg:pl-10 dark:lg:border-white/10">
            <p className="text-[15px] leading-8 text-slate-600 dark:text-slate-300/90">
              Digital marketing dashboards for checking your website and social media come in all shapes and sizes.
              Here we share some of the best solutions that provide cost-effective and innovative insights into your
              online activity.
            </p>
          </Reveal>
        </div>

        {/* Cards */}
        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {services.map((service) => {
            const visual = serviceVisuals[service.id] ?? { image: service.image, Icon: Code2, tile: "from-blue-500 to-violet-600" };
            const { Icon } = visual;
            return (
              <RevealItem key={service.id} className="h-full">
                <article className="gx-grad-border group flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_24px_60px_-40px_rgba(30,41,99,0.45)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-34px_rgba(91,33,182,0.45)] dark:bg-[#0c1233]/80 dark:shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)] dark:backdrop-blur-md">
                  {/* Image + overlay title */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={visual.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#120c4a]/95 via-[#1e1b6b]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${visual.tile} text-white shadow-lg ring-1 ring-white/30 transition-transform duration-300 group-hover:-translate-y-0.5`}
                      >
                        <Icon size={18} strokeWidth={2} />
                      </span>
                      <h3 className="text-[15px] font-extrabold uppercase leading-snug tracking-[0.02em] text-white">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
                    <p className="flex-1 text-[14px] leading-7 text-slate-600 dark:text-slate-400">{service.description}</p>
                    <Link
                      href={service.href}
                      aria-label={`Read more about ${service.title}`}
                      className="group/link mt-5 inline-flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm font-extrabold dark:border-white/[0.07]"
                    >
                      <span className="gx-grad-text">Read more</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 text-white shadow-md shadow-violet-500/30 transition-transform duration-300 group-hover/link:translate-x-1">
                        <ArrowRight size={15} />
                      </span>
                    </Link>
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
