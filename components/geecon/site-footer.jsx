"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Send, ShieldCheck } from "lucide-react";

import { footerLinks } from "../../lib/home-data";
import { Reveal, RevealGroup, RevealItem } from "./reveal";

const columns = [
  { key: "services", title: "Services" },
  { key: "products", title: "Products & Solutions" },
  { key: "about", title: "About Geecon" },
  { key: "popular", title: "Popular Links" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function FooterColumn({ title, links }) {
  return (
    <div className="group/card h-full rounded-[22px] border border-white/25 bg-white/[0.08] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_20px_40px_-24px_rgba(15,10,80,0.7)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/[0.12] sm:p-7">
      <h4 className="text-[19px] font-extrabold tracking-[-0.01em] text-white">{title}</h4>
      <span aria-hidden className="mt-2.5 block h-[3px] w-14 rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300" />
      <ul className="mt-5 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="group inline-flex items-start gap-2 text-[14px] leading-5 text-white/90 transition-colors hover:text-cyan-200"
            >
              <ChevronRight
                size={15}
                strokeWidth={2.2}
                className="mt-[2px] shrink-0 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-200"
              />
              <span className="min-w-0 break-words">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Brand icons (same marks and URLs as the site's floating contact menu) */
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.505 17.523 2 12 2S2 6.505 2 12.06c0 5.02 3.657 9.184 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.878h2.773l-.443 2.91h-2.33V22c4.78-.756 8.437-4.92 8.437-9.94z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.446-2.136 2.94v5.666H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.558V9h3.556v11.452z" />
    </svg>
  );
}

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/pages/Geecon-Systems-Pvt-Ltd/595625870489482", Icon: FacebookIcon },
  { label: "X", href: "https://x.com/geecongloballtd", Icon: XIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/geecon-systems-pvt-ltd/?originalSubdomain=in", Icon: LinkedinIcon },
];

function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanEmail = email.trim();
    setMessage("");
    setError("");

    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleanEmail }),
      });

      const text = await response.text();
      let data = {};
      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          console.error("Invalid newsletter API response:", text);
        }
      }

      if (!response.ok) {
        throw new Error(data.error || "Subscription failed. Please try again.");
      }

      setMessage(data.message || "Thank you for subscribing!");
      setEmail("");
    } catch (err) {
      console.error("Newsletter subscribe error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full lg:w-[460px]">
      <form
        onSubmit={handleSubmit}
        noValidate
        className={`flex w-full items-center gap-1.5 rounded-2xl border bg-white/10 p-1.5 backdrop-blur-xl transition-colors ${
          error ? "border-red-300" : message ? "border-emerald-300" : "border-white/25 focus-within:border-white/60"
        }`}
      >
        <input
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
            if (message) setMessage("");
          }}
          placeholder="Enter your email"
          disabled={loading}
          autoComplete="email"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-indigo-100/60 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label={loading ? "Subscribing" : "Subscribe"}
          className="flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-900/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : (
            <Send size={14} />
          )}
        </button>
      </form>
      {message && (
        <p role="status" className="mt-2 text-xs font-semibold text-emerald-200">
          ✓ {message}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-2 text-xs font-semibold text-red-200">
          {error}
        </p>
      )}
    </div>
  );
}

export function SiteFooter() {
  const pathname = usePathname() || "/";

  // The admin panel has its own layout
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="gx-footer-bg relative mt-auto overflow-hidden text-white">
      {/* glowing waves (top-right and bottom-left, as in the reference) */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="gx-fw1" x1="0" x2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.6" stopColor="#a5f3fc" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="gx-fw2" x1="1" x2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.6" stopColor="#a5f3fc" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <path d="M0 60 C360 0 760 10 1100 30 S1380 20 1440 0 V0 H0Z" fill="#ffffff" fillOpacity="0.05" />
        <path d="M720 40 C960 20 1220 40 1440 0" fill="none" stroke="url(#gx-fw1)" strokeWidth="2" />
        <path d="M860 70 C1080 40 1300 60 1440 24" fill="none" stroke="url(#gx-fw1)" strokeWidth="1" opacity="0.6" />
        <path d="M0 520 C200 470 420 500 720 560" fill="none" stroke="url(#gx-fw2)" strokeWidth="2" />
        <path d="M0 560 C220 520 460 540 700 600" fill="none" stroke="url(#gx-fw2)" strokeWidth="1" opacity="0.6" />
        <path className="gx-flow-line" d="M0 420 C360 380 760 470 1100 420 S1380 380 1440 400" fill="none" stroke="#c4b5fd" strokeOpacity="0.25" strokeWidth="1.2" />
      </svg>
      <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/30 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-cyan-300/25 blur-3xl" />
      <span aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-1/2 -translate-x-1/2 rounded-full bg-fuchsia-500/25 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Brand + newsletter (original content) in a slim glass strip */}
        <Reveal className="pt-12 sm:pt-14">
          <div className="flex flex-col gap-6 rounded-[22px] border border-white/20 bg-white/[0.06] p-6 backdrop-blur-xl sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
              <Link href="/" className="inline-flex shrink-0 items-center gap-3">
                <span className="rounded-xl bg-white p-1 shadow-lg shadow-indigo-950/30 ring-2 ring-white/50">
                  <Image src="/logo-icon-1.png" alt="Geecon Technology" width={45} height={42} className="h-8 w-auto" />
                </span>
                <span className="leading-tight">
                  <span className="block text-lg font-extrabold tracking-[0.02em]">GEECON</span>
                  <span className="block text-[9px] font-bold tracking-[0.22em] text-white/75">TECHNOLOGY</span>
                </span>
              </Link>
              <span aria-hidden className="hidden h-12 w-px bg-white/25 sm:block" />
              <div className="max-w-sm">
                <p className="text-[13.5px] leading-6 text-white/85">
                  Delivering innovative technology solutions that help businesses grow, transform and succeed in the
                  digital world.
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px] text-white/85">
                  <ShieldCheck size={14} className="text-cyan-200" />
                  <span className="font-bold text-white">Trusted Partner</span>
                  <span>Secure. Reliable. Professional.</span>
                </p>
              </div>
            </div>
            <div className="w-full lg:w-[420px] lg:shrink-0">
              <h3 className="text-lg font-extrabold">Stay Updated</h3>
              <p className="mb-3 mt-1 text-[13px] text-white/80">
                Subscribe to our newsletter for the latest updates and insights.
              </p>
              <Newsletter />
            </div>
          </div>
        </Reveal>

        {/* Link columns as glass cards */}
        <RevealGroup className="grid gap-5 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6" stagger={0.08}>
          {columns.map((col) => (
            <RevealItem key={col.key} className="h-full">
              <FooterColumn title={col.title} links={footerLinks[col.key]} />
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Bottom bar */}
        <div className="relative flex flex-col items-center gap-5 py-7 sm:flex-row sm:justify-between">
          <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          <p className="text-center text-[14px] font-medium text-white/90 sm:text-left">
            © 2026 Geecon Technology. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/45 bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-indigo-700"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
