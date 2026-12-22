import { notFound } from "next/navigation";

import { prisma } from "../../../lib/prisma";
import { OriginalServicePage } from "../../../components/original-service/original-service-page";

/* Render on each request, like the [slug] template, so admin edits to the
   banner images show at once */
export const dynamic = "force-dynamic";

/* Dedicated Social Media Marketing page. It takes priority over the shared
   [slug] template, so the other service pages are unchanged. The text is the
   original Geecon website content, word for word; only the banner images and
   gradients still come from the database record. */

const TITLE = "Social Media Marketing";

const PARAGRAPHS = [
  "We are a full service SEO agency and our social media experts help establish your business objectives and identify your target audience, create engaging and shareable content and finally link up your social media marketing with all other aspects of your online presence.",
  "We will tailor Social Media Marketing strategy specifically for your brand and your audience. You all get fully supported and managed social programs, content planning and generation, as well as blogger outreach and video distribution among other services that are aimed to attract new customers and increase your profitability.",
  "Our Social Media Services gives you the possibility to connect and share information leading to an increase of the brand, products or services awareness. The results of Social Media Advertising are reflected in the number of retweets, shares, comments, likes and views.",
  "Social Media Marketing encourage user-generated content in most popular being Facebook, Google+, Twitter, Pinterest and LinkedIn.",
  { heading: "Brand Monitoring" },
  "Improve your business’ reputation using the social media tools within the software marketing. Detect and record every mention of your brand to find out what your clients and potential customers are saying in relation to key industry term.",
  { heading: "Social Media Contests" },
  "Facebook, Twitter or Pinterest contest can highly increases the quality traffic in your business in a short period of time. Our experts will determine which types of contest and which social networking platforms are the most suitable for your brand.",
  { heading: "Social Media Management" },
  "Our social media professionals via Facebook, Twitter and LinkedIn will communicate with your current and potential customers, increase traffic to your website and achieve great results in influencing and building relations with your target audience.",
  { heading: "Setup & Custom Profile Design" },
  "Social media profiles created and tailored with awesome images, fantastic graphics and striking page designs will definitely attract attention from interested parties over a competitor company.",
];

const CLOSING = "Visit the site for other services.";

export default async function SocialMediaMarketingPage() {
  const service = await prisma.service
    .findUnique({ where: { slug: "social-media-marketing-services" } })
    .catch((error) => {
      console.error("Social Media Marketing fetch error:", error);
      return null;
    });

  if (!service || !service.isActive) notFound();

  return <OriginalServicePage title={TITLE} paragraphs={PARAGRAPHS} closing={CLOSING} service={service} />;
}
