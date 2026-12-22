import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { prisma } from "../../../lib/prisma";
import { MotionProvider } from "../../../components/geecon/motion-provider";
import { HeadingBar, Reveal } from "../../../components/geecon/reveal";
import { ServiceTitle } from "../../../components/original-service/service-title";

/* Render on each request so admin edits to product images show at once */
export const dynamic = "force-dynamic";

/* Products page. All text is the original Geecon website content, word for
   word, in the original order; only the images (and whether a product is
   active) come from the database, matched by slug. */

const TITLE = "Products";

const INTRO =
  "Geecon is a Technology Driven company with a mission of “Developing and implementing new technology to contribute towards rapid growth of various products”.Harness the power of web, virtualisation and big data with our comprehensive IT management and advanced analytics offerings.";

const PRODUCTS = [
  {
    slug: "global-hr",
    name: "Global HR",
    subtitle: "Complete HR Solution",
    taglines: ["“Make HR Process Quick, Easy and Simple.”", "“HR software for companies where people matter.”"],
    tour: "“TAKE A TOUR OF GLOBAL HR!”",
    feature: "POWERFUL BUT SIMPLE.",
    description:
      "We strive to make our customers happy. As a team we have a long track record of delivering successful HR solutions on an international basis.",
  },
  {
    slug: "facewebinar",
    name: "Facewebinar",
    subtitle: "Video Conferencing Tool",
    taglines: [
      "“Online meetings made easy with simplified video conferencing.”",
      "“Transform your interactions into effective collaboration with live Facewebinar video.”",
    ],
    tour: "“TAKE A TOUR OF FACEWEBINAR!”",
    feature: "WEB BASED MEETINGS.",
    description:
      "Facewebinar is a free video conferencing tool to setup simple online meetings using web based platform.Screen sharing, online meetings and team collaboration are all fast and quick.",
  },
  {
    slug: "gift-aid-claims",
    name: "Gift Aid Claims",
    subtitle: "Online Gift Aid Submission",
    taglines: ["“Manage your Gift Aid online.”", "“Easy to use Gift Aid solutions and supporting services for Charities.”"],
    tour: "“TAKE A TOUR OF GIFT AID SOLUTION”",
    feature: "GIFT AID MANAGEMENT.",
    description:
      "Our commitment to delivering high quality, flexible and reliable solutions remains at the forefront of our business ethos.Make your donation go further with our solution.",
  },
  {
    slug: "invoice-made-simple",
    name: "Invoice Made Simple",
    subtitle: "Invoicing Solution",
    taglines: ["“Managing your Invoice Online.”", "“Simple and Powerful online invoicing for your Business.”"],
    tour: "“TAKE A TOUR OF INVOICE MADE SIMPLE!”",
    feature: "GET PAID FASTER.",
    description:
      "Stop Stuffing. Be Professinal. As a team we have a long track record of delivering successful Invoicing solutions on an international basis.",
  },
  {
    slug: "crm-360",
    name: "CRM 360",
    subtitle: "Customer Relationship Management",
    taglines: [
      "“With its enormous flexibility, its functions and modules, CRM 360 is especially suitable for the use in critical environments of your enterprise.”",
    ],
    tour: "“TAKE A TOUR OF CRM 360”",
    feature: "MANAGE YOUR CUSTOMERS.",
    description:
      "Lead Management, Sales Force Automation, Activity Management, and Customer Service are at the core of CRM 360. However, there are plenty of other features that extend this core.",
  },
  {
    slug: "bulk-sms-solution",
    name: "Business SMS World",
    subtitle: "Mobile Marketing Service",
    taglines: [
      "“The fastest and most cost effective mobile marketing service.”",
      "“It is an innovative & inspiring mobile solution built on mobiity-e platform.”",
    ],
    tour: "“TAKE A TOUR OF BUSINESS SMS WORLD!”",
    feature: "BULK SMS SOLUTION.",
    description:
      "BussinessSMS is one among the leaders in providing effective, efficient and responsive bulk messaging solutions including two-way SMS integration for wireless communication",
  },
  {
    slug: "my-projects",
    name: "My Projects",
    subtitle: "Project Management Tool",
    taglines: [
      "“Managing projects isn’t easy, which is why you need the best technology. to manages your projects against budgets, scheduled & resources in real time.”",
    ],
    tour: "“TAKE A TOUR OF MY PROJECTS”",
    feature: "MANAGE PROJECTS ONLINE",
    description:
      "My Projects is a collaboration tool that organizes your projects into boards. In one glance, My Projects tells you what is being worked on, whos working on what, and where something is in a process.",
  },
  {
    slug: "cms-avatar",
    name: "CMS Avatar",
    subtitle: "Build CMS Website",
    taglines: [
      "“Fast, lightweight core capable of powering multiple sites and handle millions of hits per day. Control where images and files are stored and who has access to given folders.”",
    ],
    tour: "“TAKE A TOUR OF CMS AVATAR”",
    feature: "CMS WEBSITE TOOL.",
    description:
      "Create, manage, and deploy unlimited pages and Links. You can control your information as and when you need. Change your website when you want.",
  },
  {
    slug: "listing-based-portals",
    name: "Online Directory",
    subtitle: "Listing Based Portal",
    taglines: [
      "“We are India’s online portal providing an opportunity to have real time access to relevant information regarding various Industries.”",
    ],
    tour: "“TAKE A TOUR OF ONLINE DIRECTORY”",
    feature: "LISTING BASED PORTALS.",
    description:
      "The best way to experience the reach and benefits of the portal in accelerating your business would be for you to get registered with our site. Please treat this as a personal invitation to do so.",
  },
  {
    slug: "syncmydocs",
    name: "SyncMyDocs",
    subtitle: "Docs Anytime Anywhere",
    taglines: [
      "“SyncMyDocs provides the ability to utilize cloud technologies while retaining that precious right we call privacy.”",
    ],
    tour: "“TAKE A TOUR OF SYNCMYDOCS!”",
    feature: "DOCUMENT MANAGEMENT SYSTEM.",
    description:
      "SyncMyDocs provides unparalleled flexibility, unified visibility and centralized control over file services to optimize collaboration with people both inside and outside the organization.",
  },
  {
    slug: "data360",
    name: "Data360",
    subtitle: "Reporting and Analysis Tool",
    taglines: [
      "“DATA360 is a robust business intelligence platform. It is a comprehensive business intelligence platform which comes with an inbuilt ETL tool, reporting tool and analytics.”",
    ],
    tour: "Take a tour of our data360",
    feature: "REPORTING AND ANALYSIS TOOL",
    description:
      "DATA 360 works best in the hands of people who actually use the information it delivers. The simple user interface keeps you up and running on your own, though help is just a step away.",
  },
];

const CARD =
  "gx-grad-border rounded-[22px] bg-white shadow-[0_24px_60px_-40px_rgba(30,41,99,0.45)] dark:bg-[#0c1233] dark:shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)]";

/* Homepage service-card hover: purple lift shadow, deeper glow in dark */
const CARD_HOVER =
  "transition-shadow duration-500 group-hover/card:shadow-[0_34px_70px_-34px_rgba(91,33,182,0.45)] dark:group-hover/card:shadow-[0_34px_70px_-30px_rgba(124,58,237,0.5)]";

/* Images and active state from the database; the text never depends on it */
async function getProductRecords() {
  try {
    const records = await prisma.product.findMany({
      where: { slug: { in: PRODUCTS.map((product) => product.slug) } },
      select: { slug: true, bannerImage: true, logoImage: true, isActive: true },
    });
    return new Map(records.map((record) => [record.slug, record]));
  } catch (error) {
    console.error("Products fetch error:", error);
    return new Map();
  }
}

function ReadMore({ product, className = "" }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      aria-label={`Read More about ${product.name}`}
      className={`gx-cta-glow group/link relative inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-5 text-[14px] font-bold text-white shadow-md shadow-violet-500/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/40 hover:brightness-110 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`}
    >
      Read More
      <ArrowRight size={15} className="transition-transform duration-300 group-hover/link:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover/link:translate-x-0" />
    </Link>
  );
}

function ProductCard({ product, record }) {
  return (
    <div className="group/card relative h-full transition-transform duration-500 ease-out hover:-translate-y-1.5 focus-within:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-within:translate-y-0 lg:h-[410px] lg:[perspective:1500px]">
      <div className="relative flex h-full w-full flex-col transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none lg:block lg:[transform-style:preserve-3d] lg:group-focus-within/card:[transform:rotateY(180deg)] lg:group-hover/card:[transform:rotateY(180deg)]">
        {/* ---------- Front: images, name, subtitle, taglines ---------- */}
        <article className={`${CARD} ${CARD_HOVER} flex flex-col overflow-hidden p-2.5 max-lg:rounded-b-none lg:absolute! lg:inset-0 lg:[backface-visibility:hidden]`}>
          <div className="relative h-[96px] shrink-0 overflow-hidden rounded-[16px] bg-slate-100 dark:bg-[#0b1330]">
            {record?.bannerImage ? (
              <Image
                src={record.bannerImage}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover/card:scale-[1.07] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500" />
            )}
          </div>

          {record?.logoImage ? (
            <div className="relative z-10 mx-auto -mt-[36px] flex h-[74px] w-[74px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[3px] border-violet-500 bg-white p-2.5 shadow-[0_10px_26px_-8px_rgba(91,33,182,0.45)] dark:border-violet-400">
              <Image src={record.logoImage} alt={`${product.name} logo`} width={74} height={74} className="h-full w-full object-contain" />
            </div>
          ) : (
            <div className="h-4" />
          )}

          <div className="flex flex-1 flex-col px-4 pb-4 pt-3 text-center sm:px-5 lg:justify-center lg:pb-8">
            <h2 className="text-[19px] font-bold leading-tight tracking-[-0.02em] text-slate-900 dark:text-white">{product.name}</h2>
            <p className="mt-1 text-[12.5px] font-semibold text-violet-600 dark:text-violet-300">{product.subtitle}</p>
            <div className="mt-4 space-y-1.5">
              {product.taglines.map((tagline) => (
                <p key={tagline} className="text-[13px] leading-[1.65] text-slate-600 dark:text-slate-300">
                  {tagline}
                </p>
              ))}
            </div>
          </div>
        </article>

        {/* ---------- Back: tour heading, feature heading, description, Read More
             (flips in on desktop; stacked under the front on smaller screens) ---------- */}
        <article
          className={`${CARD} ${CARD_HOVER} flex flex-1 flex-col overflow-hidden text-center max-lg:-mt-px max-lg:rounded-t-none lg:absolute! lg:inset-0 lg:[backface-visibility:hidden] lg:[transform:rotateY(180deg)]`}
        >
          <div className="flex flex-1 flex-col px-5 pb-2 pt-5 sm:px-6 lg:justify-center lg:pt-6">
            <p className="gx-grad-text text-[11px] font-extrabold tracking-[0.12em]">{product.tour}</p>
            <div className="mx-auto mt-3 h-px w-full bg-slate-100 dark:bg-white/[0.08]" />
            <h3 className="mt-4 text-[17px] font-extrabold leading-tight text-slate-900 dark:text-white">{product.feature}</h3>
            <p className="mt-3 text-[13px] leading-[1.7] text-slate-600 dark:text-slate-300">{product.description}</p>
            {record?.logoImage && (
              <div className="mx-auto mt-5 hidden h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white p-1.5 lg:flex dark:border-white/10">
                <Image src={record.logoImage} alt="" width={36} height={36} className="h-full w-full object-contain" />
              </div>
            )}
          </div>
          <ReadMore product={product} className="m-2.5 h-[46px] shrink-0 rounded-[16px]" />
        </article>
      </div>
    </div>
  );
}

export default async function ProductsPage() {
  const records = await getProductRecords();
  const products = PRODUCTS.filter((product) => records.get(product.slug)?.isActive !== false);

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
              <ServiceTitle title={TITLE} />
            </div>
          </section>

          {/* ================= INTRO + PRODUCTS ================= */}

          <section className="gx-section-soft relative z-10 pb-20 sm:pb-24">
            <div className="mx-auto -mt-28 max-w-7xl px-4 sm:-mt-32 sm:px-6 lg:px-10">
              <Reveal y={30}>
                <div className={`${CARD} p-6 text-center sm:p-8 lg:px-14 lg:py-10`}>
                  <HeadingBar className="mx-auto mb-5" />
                  <p className="mx-auto max-w-4xl text-[16px] font-medium leading-8 text-slate-700 sm:text-[17px] sm:leading-9 dark:text-slate-200">
                    {INTRO}
                  </p>
                </div>
              </Reveal>

              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product, index) => (
                  <Reveal key={product.slug} y={26} delay={(index % 3) * 0.08} className="h-full">
                    <ProductCard product={product} record={records.get(product.slug)} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </MotionProvider>
  );
}
