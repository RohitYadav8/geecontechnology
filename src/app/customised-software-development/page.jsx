import { notFound } from "next/navigation";

import { prisma } from "../../../lib/prisma";
import { OriginalServicePage } from "../../../components/original-service/original-service-page";

/* Render on each request, like the [slug] template, so admin edits to the
   banner images show at once */
export const dynamic = "force-dynamic";

/* Dedicated Customised Software Development page. It takes priority over the
   shared [slug] template, so the other service pages are unchanged. The body
   text is the original Geecon website content, word for word; only the
   banner images and gradients still come from the database record. */

const TITLE = "Customised Software Development";

const PARAGRAPHS = [
  "Geecon is a Customised Software Development company. We provide full-cycle software development service encompassing requirements definition, application design, development, and deployment as well as software support and upgrade.",
  "We offer personal touch to all of our customers. For this, we allocate a dedicated manager to every project that keep communications going uninterruptedly from the outset. This approach helps us rapidly respond to changes initiated by our customers, adjust project team size when necessary, provide all the support, and ensure further project development.",
  "Our custom application development services include a mix of highly developed, expert processes to help you implement cost-effective, efficient applications designed to make your business run better. By utilizing pre-built frameworks, we are able to develop your customized applications with unparalleled speed, reliability and cost-effectiveness.",
  "Partner with a group of thinkers, Makers, code ninjas and problem solvers that believe in building software products that have real purpose.",
  "We build custom software products that drive revenue and provide seamless customer experiences for your business.",
  "We employ a comprehensive engineering methodology based on high-quality practices that have been independently assessed through standard quality frameworks. We have developed processes that support a rigorous Agile-based methodology, which is particularly useful in supporting rapidly evolving requirements and quick-turn prototypes within timeframes of days and weeks. This development framework allows projects to make extensive use of mature and robust class hierarchies implementing low-level controls and contingency processes while providing an excellent model for high-level application architectures.",
];

export default async function CustomisedSoftwareDevelopmentPage() {
  const service = await prisma.service
    .findUnique({ where: { slug: "customised-software-development" } })
    .catch((error) => {
      console.error("Customised Software Development fetch error:", error);
      return null;
    });

  if (!service || !service.isActive) notFound();

  return <OriginalServicePage title={TITLE} paragraphs={PARAGRAPHS} service={service} />;
}
