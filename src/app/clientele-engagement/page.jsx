import { prisma } from "../../../lib/prisma";
import { MotionProvider } from "../../../components/geecon/motion-provider";
import { ClienteleHero } from "./clientele-hero";
import { ClientLogoWall } from "./client-logo-wall";

/* Render on each request so clients added or changed in the admin panel show at once */
export const dynamic = "force-dynamic";

/* Clientele & Engagement: the original Geecon heading and description, word
   for word, and every active client logo once, in the admin panel's order. */

const DESCRIPTION =
  "It has been great honoured to work with the well known organisation.Few of our esteemed Engagements are listed below…";

/* one entry per client, in case the same logo was added twice */
function uniqueClients(clients) {
  const seen = new Set();
  return clients.filter((client) => {
    const key = `${client.name}`.trim().toLowerCase() + "|" + `${client.logo}`.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function getClients() {
  try {
    const clients = await prisma.client.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
      select: { id: true, name: true, logo: true },
    });
    return uniqueClients(clients.filter((client) => client.logo));
  } catch (error) {
    console.error("Clients fetch error:", error);
    return [];
  }
}

export default async function ClienteleEngagementPage() {
  const clients = await getClients();

  return (
    <MotionProvider>
      <div className="gx-page flex min-h-screen flex-col">
        <main className="flex-1 overflow-x-clip">
          <ClienteleHero description={DESCRIPTION} />

          <section className="gx-section-soft relative px-4 pb-16 pt-2 sm:px-6 sm:pb-20 lg:px-10 lg:pb-24">
            <div className="mx-auto max-w-7xl">
              {clients.length > 0 ? (
                <ClientLogoWall clients={clients} />
              ) : (
                <div className="py-12 text-center">
                  <h2 className="text-xl font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white">No clients available</h2>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Client information will appear here once it is added.</p>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </MotionProvider>
  );
}
