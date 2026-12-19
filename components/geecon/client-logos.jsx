"use client";

import Image from "next/image";

import { clients } from "../../lib/home-data";
import { Reveal, RevealGroup, RevealItem } from "./reveal";

/** Original client logos in a single bordered panel (5 × 2 on desktop). */
export function ClientLogos() {
  return (
    <section className="relative pb-20 pt-4 sm:pb-24" aria-label="Our clients">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <Reveal>
          <div className="gx-grad-border rounded-[24px] bg-white/80 p-2 shadow-[0_30px_70px_-45px_rgba(30,41,99,0.4)] backdrop-blur-md sm:p-3 dark:bg-white/[0.04]">
            <RevealGroup className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5" stagger={0.05}>
              {clients.map((client) => (
                <RevealItem key={client.id}>
                  <div className="group flex h-24 items-center sm:h-28 justify-center rounded-2xl border border-slate-100 bg-white px-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_18px_40px_-24px_rgba(91,33,182,0.5)] dark:border-transparent">
                    <div className="relative h-14 w-full sm:h-16">
                      <Image
                        src={client.logo}
                        alt={client.name}
                        fill
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 200px"
                        className="object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
