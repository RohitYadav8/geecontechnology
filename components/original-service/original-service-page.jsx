import Image from "next/image";
import { Check } from "lucide-react";

import { MotionProvider } from "../geecon/motion-provider";
import { HeadingBar, Reveal, RevealGroup, RevealItem } from "../geecon/reveal";
import { OriginalBrochureForm } from "./original-brochure-form";
import { ServiceTitle } from "./service-title";

/* Layout shared by the pages in the Services menu. It shows the original
   Geecon website text, word for word, in the homepage's design language:
   the animated gradient hero, gradient-bordered glass cards, Reveal scroll
   animations and the homepage's light and dark colours.

   paragraphs: in page order, each one of
     - a string: a paragraph
     - { label, text }: a paragraph that opens with a bold lead-in such as "VPS Hosting :"
     - { list: [...] }: a bullet list
     - { heading }: a sub-heading
   closing: an optional last line, shown as plain text. */

const CARD =
  "gx-grad-border rounded-[22px] bg-white/80 shadow-[0_24px_60px_-40px_rgba(30,41,99,0.45)] backdrop-blur-md dark:bg-[#0c1233]/80 dark:shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)]";

function Block({ block, index }) {
  if (block.heading) {
    return (
      <Reveal y={20} className="pt-4">
        <h2 className="text-[22px] font-extrabold leading-tight tracking-[-0.03em] text-slate-900 sm:text-2xl dark:text-white">
          {block.heading}
        </h2>
        <HeadingBar className="mt-3" />
      </Reveal>
    );
  }

  if (block.list) {
    /* short items sit two to a row; sentence-length items get the full width */
    const long = block.list.some((item) => item.length > 60);
    return (
      <RevealGroup className={`grid gap-3 ${long ? "" : "sm:grid-cols-2"}`} stagger={0.06}>
        {block.list.map((item) => (
          <RevealItem key={item} className="h-full">
            <div className="group flex h-full items-start gap-3 rounded-2xl border border-slate-200/80 bg-white/70 p-4 shadow-[0_20px_50px_-35px_rgba(30,41,99,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 dark:border-white/[0.07] dark:bg-white/[0.03] dark:hover:border-violet-400/30">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                <Check size={15} strokeWidth={2.6} />
              </span>
              <p className="pt-1 text-[14px] leading-6 text-slate-700 dark:text-slate-300">{item}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    );
  }

  const { label, text } = typeof block === "string" ? { text: block } : block;

  if (index === 0) {
    return (
      <Reveal y={20}>
        <HeadingBar className="mb-5" />
        <p className="text-[17px] font-semibold leading-8 text-slate-900 sm:text-lg sm:leading-9 dark:text-white">{text}</p>
      </Reveal>
    );
  }

  return (
    <Reveal y={20}>
      <p className="text-[15px] leading-8 text-slate-600 dark:text-slate-300/90">
        {label && <strong className="font-extrabold text-slate-900 dark:text-white">{label} </strong>}
        {text}
      </p>
    </Reveal>
  );
}

export function OriginalServicePage({ title, paragraphs, closing, service }) {
  const lightBanner = service.bannerImage || service.darkBannerImage;
  const darkBanner = service.darkBannerImage || service.bannerImage;

  return (
    <MotionProvider>
      <div className="gx-page flex min-h-screen flex-col">
        <main className="flex-1 overflow-x-clip">
          {/* ================= HERO (homepage hero background) ================= */}

          <section className="gx-hero-bg relative isolate overflow-hidden px-6 pb-40 pt-16 text-center sm:px-8 sm:pb-44 sm:pt-20 lg:px-10">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
                backgroundSize: "56px 56px",
                maskImage: "radial-gradient(ellipse at 50% 40%, #000 30%, transparent 75%)",
              }}
            />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[120%] -translate-x-1/2 rounded-[100%] bg-cyan-400/20 blur-3xl" />
            <svg aria-hidden className="pointer-events-none absolute inset-x-0 bottom-24 h-24 w-full opacity-40" viewBox="0 0 1200 100" preserveAspectRatio="none">
              <path className="gx-flow-line" d="M0 70 C200 20 400 100 600 60 S1000 10 1200 50" fill="none" stroke="#a5b4fc" strokeWidth="1.5" />
              <path className="gx-flow-line" d="M0 90 C250 50 450 110 650 80 S1000 40 1200 75" fill="none" stroke="#67e8f9" strokeWidth="1" />
            </svg>

            <div className="relative">
              <ServiceTitle title={title} />
            </div>
          </section>

          {/* ================= BANNER + CONTENT ================= */}

          <section className="gx-section-soft relative z-10 pb-20 sm:pb-24">
            <div className="mx-auto -mt-28 max-w-7xl px-4 sm:-mt-32 sm:px-6 lg:px-10">
              {lightBanner && (
                <Reveal y={30}>
                  <div className={`${CARD} group p-2 sm:p-2.5`}>
                    <div className="relative h-[150px] w-full overflow-hidden rounded-[16px] bg-slate-100 sm:h-[220px] md:h-[260px] lg:h-[300px] dark:bg-[#0b1330]">
                      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                        <Image src={lightBanner} alt={title} fill priority sizes="(max-width: 1280px) 100vw, 1240px" className="object-cover object-center dark:hidden" />
                        <Image src={darkBanner} alt={title} fill priority sizes="(max-width: 1280px) 100vw, 1240px" className="hidden object-cover object-center dark:block" />
                      </div>
                      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120c4a]/15 via-transparent to-transparent dark:from-black/25" />
                    </div>
                  </div>
                </Reveal>
              )}

              <div className="mt-8 grid items-start gap-8 sm:mt-10 lg:grid-cols-[minmax(0,1fr)_340px] xl:gap-10">
                {/* Original body text */}
                <article className={`${CARD} min-w-0 space-y-5 p-6 sm:p-8 lg:p-10`}>
                  {paragraphs.map((block, index) => (
                    <Block key={index} block={block} index={index} />
                  ))}

                  {closing && (
                    <Reveal y={16}>
                      <p className="flex items-center gap-3 pt-2 text-[15px] font-bold text-slate-900 dark:text-white">
                        <span aria-hidden className="h-[4px] w-8 shrink-0 rounded-full bg-gradient-to-r from-blue-600 via-violet-500 to-cyan-400" />
                        {closing}
                      </p>
                    </Reveal>
                  )}
                </article>

                {/* Brochure form */}
                <Reveal delay={0.12} className="mx-auto w-full max-w-[420px] lg:sticky lg:top-28 lg:max-w-none">
                  <OriginalBrochureForm />
                </Reveal>
              </div>
            </div>
          </section>
        </main>
      </div>
    </MotionProvider>
  );
}
