import { prisma } from "../../../lib/prisma";
import { MotionProvider } from "../../../components/geecon/motion-provider";
import { ProductsHero } from "./products-hero";
import { ProductShowcase } from "./product-showcase";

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

export default async function ProductsPage() {
  const records = await getProductRecords();
  const products = PRODUCTS.filter((product) => records.get(product.slug)?.isActive !== false).map((product) => ({
    product,
    record: records.get(product.slug) ?? null,
  }));

  return (
    <MotionProvider>
      <div className="gx-page flex min-h-screen flex-col">
        <main className="flex-1 overflow-x-clip">
          <ProductsHero title={TITLE} intro={INTRO} />

          <section className="gx-section-soft relative px-4 pb-20 pt-4 sm:px-6 sm:pb-24 lg:px-10">
            <div className="mx-auto max-w-7xl">
              <ProductShowcase products={products} />
            </div>
          </section>
        </main>
      </div>
    </MotionProvider>
  );
}
