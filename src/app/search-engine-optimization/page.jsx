import { notFound } from "next/navigation";

import { prisma } from "../../../lib/prisma";
import { OriginalServicePage } from "../../../components/original-service/original-service-page";

/* Render on each request, like the [slug] template, so admin edits to the
   banner images show at once */
export const dynamic = "force-dynamic";

/* Dedicated Search Engine Optimisation page. It takes priority over the
   shared [slug] template, so the other service pages are unchanged. The text
   is the original Geecon website content, word for word; only the banner
   images and gradients still come from the database record. */

const TITLE = "Search Engine Optimisation";

const PARAGRAPHS = [
  "Search Engine Optimisation is a complex and constantly changing arena. It is one of the most effective (in ROI) marketing techniques used in the digital age in improving bottom line figures. An SEO (Search Engine Optimiser) helps improve a websites visibility on search engines like Google, Bing and Yahoo for a given number of target keywords normally related to the products and services you offer.",
  "SEO offers one of the highest returns on marketing investment and so has become an essential marketing strategy for businesses who wish to reach new clients and customers.",
  "If carried out in an effective manner, search engine optimisation can significantly increase the traffic to your website and grow your business by way of high search engine rankings or alternative techniques that bring on good returns (ROI). It is crucial to ensure that your website and business stays ahead of the game and continues to follow Google’s guidelines outlined in their webmasters section.",
  "Search Engine Optimization is fundamental and essential and our Search Engine Optimization strategies will get you a high-ranking placement in search results. We all provide a full SEO keyword rankings report, as well as link building profile report and indexed page information. Our customer focused team will improve your traffic flow and increase sales for your internet based operations.",
  "We provide a detailed results of your website SEO performance evaluation, as well as data about your traffic, top referring keywords and a full break down of search engine activity.",
  "Important SEO element is the target keywords. Let our team determine the best future strategy for all your link building activities and you all increase your search engine traffic and get profitability.",
  "Search Engine Optimization is not a simple accompaniment to online marketing – it is Online Marketing itself. We are aware of Search Engine Optimization importance for businesses that is why we offer to our valued clients the high quality complete package at a low price. We keep up-to-date with the very latest guidelines from all major search engines such as Google, Bing, Yandex and Yahoo.",
];

const CLOSING = "Visit the site for other services.";

export default async function SearchEngineOptimisationPage() {
  const service = await prisma.service
    .findUnique({ where: { slug: "search-engine-optimization" } })
    .catch((error) => {
      console.error("Search Engine Optimisation fetch error:", error);
      return null;
    });

  if (!service || !service.isActive) notFound();

  return <OriginalServicePage title={TITLE} paragraphs={PARAGRAPHS} closing={CLOSING} service={service} />;
}
