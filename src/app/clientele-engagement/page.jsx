"use client";

import { useEffect, useState } from "react";

import { AnimateIn } from "../../../components/animate-in";
import { AnimatedHeading } from "../../../components/animated-heading";
import { FloatingBlob } from "../../../components/floating-blob";
import ClientLogoGrid from "../../../components/client-logo-grid";

/* Clientele & Engagement: the original Geecon heading and description, word
   for word, and every client logo once. Clients come from /api/clients as
   before, so admin changes still show here. */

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

export default function ClienteleEngagementPage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await fetch("/api/clients", { cache: "no-store" });

        if (!response.ok) {
          throw new Error("Failed to fetch clients");
        }

        const data = await response.json();
        setClients(Array.isArray(data) ? uniqueClients(data.filter((client) => client.logo)) : []);
      } catch (error) {
        console.error("Clients fetch error:", error);
        setClients([]);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-[#060b16]">
      <main className="relative flex-1 overflow-hidden">
        {/* ================= HERO ================= */}

        <section className="brand-grad relative overflow-hidden px-6 pb-40 pt-16 text-center text-white sm:px-8 sm:pb-44 sm:pt-20 lg:px-10">
          <FloatingBlob className="-left-40 top-24 h-[460px] w-[460px]" color="bg-cyan-300/35" duration={18} />
          <FloatingBlob className="-right-28 -top-24 h-[420px] w-[420px]" color="bg-violet-300/40" duration={16} />

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />

          <div className="relative mx-auto max-w-4xl">
            <AnimatedHeading
              text="Clientele & Engagement"
              as="h1"
              delay={0.05}
              highlightFrom={2}
              highlightClassName="brand-text-light"
              className="text-[40px] font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-[72px]"
            />

            <AnimateIn delay={0.2}>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-indigo-50/90 sm:text-lg">{DESCRIPTION}</p>
            </AnimateIn>
          </div>
        </section>

        {/* ================= CLIENT LOGOS ================= */}

        <div className="relative z-10 -mt-28 px-4 pb-14 sm:-mt-32 sm:px-6 sm:pb-16 lg:px-10">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-slate-100 bg-white px-4 py-8 shadow-[0_40px_100px_-40px_rgba(15,23,42,.35)] sm:px-8 sm:py-10 lg:px-12 lg:py-12 dark:border-white/[0.07] dark:bg-[#0b1220]">
            {loading ? (
              <div className="flex min-h-60 items-center justify-center">
                <div className="text-center">
                  <span className="brand-grad mx-auto block h-10 w-10 animate-spin rounded-full [mask:radial-gradient(farthest-side,transparent_calc(100%-4px),#000_0)]" />
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Loading clients...</p>
                </div>
              </div>
            ) : clients.length > 0 ? (
              <AnimateIn delay={0.05}>
                <ClientLogoGrid clients={clients} />
              </AnimateIn>
            ) : (
              <div className="py-12 text-center">
                <h2 className="text-xl font-extrabold tracking-[-0.03em] text-slate-950 dark:text-white">No clients available</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Client information will appear here once it is added.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
